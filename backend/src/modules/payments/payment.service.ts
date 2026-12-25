import { createHash, randomUUID } from 'node:crypto';
import { forbidden, notFound } from '../../shared/errors.js';
import type { CatalogService, ResolvedPurchase } from '../catalog/catalog.types.js';
import type { GameFileRecord } from '../game-files/game-file.types.js';
import type { GameFileService } from '../game-files/game-file.service.js';
import type { CurrencyState } from '../xml/resource-updater.js';
import type { XmlUpdateOutcome, XmlUpdateProcessor } from '../xml/xml-update.processor.js';
import type { TransactionRepository } from '../transactions/transaction.types.js';
import type { PaymentGateway } from './payment-gateway.js';
import type { OrderStatus, PaymentRecord, PaymentRepository } from './payment.types.js';
import { assertCatalogPlanCodes, resolvePlanCode } from './plan-code.map.js';
import type { AppliedCampaign, CampaignService } from '../campaigns/campaign.types.js';
import type { UserRepository } from '../users/user.types.js';

export interface InitiatePaymentInput {
  userId: string;
  cityId: string;
  gameId: string;
  clanId?: string | null;
  packageId: string;
  gameFileId: string;
  /** Optional user-entered coupon code. Applied only when explicitly provided. */
  campaignCode?: string;
  /** Opaque token from hosted tokenization; raw card numbers/CVC are rejected at the route. */
  paymentToken?: string;
}

export interface PublicPayment {
  paymentId: string;
  transactionId: string;
  status: OrderStatus;
  packageId: string;
  categoryId: string;
  amount: number;
  price: number;
  finalPrice: number;
  currency: string | null;
  gameFileId: string;
  targetGameFileId: string | null;
  downloadUrl: string | null;
  providerReference: string | null;
  failureReason: string | null;
  campaignId: string | null;
  campaignName: string | null;
  discountRate: number | null;
  discountAmount: number | null;
  currencyBefore?: CurrencyState;
  currencyAfter?: CurrencyState;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentDtoExtras {
  targetGameFileId?: string | null;
  downloadUrl?: string | null;
  currencyBefore?: CurrencyState;
  currencyAfter?: CurrencyState;
}

export function toPublicPayment(record: PaymentRecord, extras: PaymentDtoExtras = {}): PublicPayment {
  const targetGameFileId = extras.targetGameFileId ?? null;
  return {
    paymentId: record.paymentId,
    transactionId: record.transactionId,
    status: record.status,
    packageId: record.packageId,
    categoryId: record.categoryId,
    amount: record.amount,
    price: record.price,
    finalPrice: record.finalPrice ?? record.price,
    currency: record.currency,
    gameFileId: record.gameFileId,
    targetGameFileId,
    downloadUrl: extras.downloadUrl ?? (targetGameFileId ? `/api/game-files/${targetGameFileId}/download` : null),
    providerReference: record.providerReference,
    failureReason: record.failureReason,
    campaignId: record.campaignId ?? null,
    campaignName: record.campaignName ?? null,
    discountRate: record.discountRate ?? null,
    discountAmount: record.discountAmount ?? null,
    ...(extras.currencyBefore ? { currencyBefore: extras.currencyBefore } : {}),
    ...(extras.currencyAfter ? { currencyAfter: extras.currencyAfter } : {}),
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

function extrasFromOutcome(outcome: XmlUpdateOutcome | null): PaymentDtoExtras {
  return outcome
    ? {
        targetGameFileId: outcome.targetGameFileId,
        downloadUrl: outcome.downloadUrl,
        currencyBefore: outcome.before,
        currencyAfter: outcome.after,
      }
    : {};
}

export interface PaymentService {
  initiate(input: InitiatePaymentInput): Promise<PublicPayment>;
  getOwned(paymentId: string, userId: string): Promise<PublicPayment>;
  listByUser(userId: string): Promise<PublicPayment[]>;
}

/** Computes a stable, unique-per-attempt idempotency key; no client-supplied amounts involved. */
function buildIdempotencyKey(
  userId: string,
  gameFileId: string,
  packageId: string,
  attempt: number,
): string {
  return createHash('sha256')
    .update(`${userId}|${gameFileId}|${packageId}|attempt:${attempt}`)
    .digest('hex');
}

export class OrderPaymentService implements PaymentService {
  private readonly xmlInFlight = new Map<string, Promise<XmlUpdateOutcome | null>>();

  constructor(
    private readonly payments: PaymentRepository,
    private readonly transactions: TransactionRepository,
    private readonly catalog: CatalogService,
    private readonly gameFiles: GameFileService,
    private readonly gateway: PaymentGateway,
    private readonly xmlProcessor: XmlUpdateProcessor,
    private readonly campaigns: CampaignService | null = null,
    private readonly users: Pick<UserRepository, 'findById'> | null = null,
    private readonly now: () => Date = () => new Date(),
  ) {}

  async initiate(input: InitiatePaymentInput): Promise<PublicPayment> {
    // 1. Verify XML file ownership and city/game match before touching payment state.
    const gameFile = await this.gameFiles.getOwned(input.gameFileId, input.userId);
    if (gameFile.cityId !== input.cityId || gameFile.gameId !== input.gameId) {
      throw forbidden('Dosya bu oturumun sehrine ait degil');
    }

    // 2. Resolve package, price, amount+bonus and planCode strictly from backend catalog.
    const catalog = await this.catalog.getCatalog();
    assertCatalogPlanCodes(catalog);
    const purchase = await this.catalog.resolvePurchase(input.packageId);
    const planCode = resolvePlanCode(input.packageId);

    // 3. Idempotency: return an active/completed order instead of charging twice.
    const existingOrders = await this.payments.findByOrder(
      input.userId,
      input.gameFileId,
      input.packageId,
    );
    const activeOrDone = existingOrders.find((p) => p.status !== 'FAILED');
    if (activeOrDone) {
      const tx = await this.transactions.findById(activeOrDone.transactionId);
      if (activeOrDone.status === 'COMPLETED' && tx?.targetGameFileId) {
        return toPublicPayment(activeOrDone, { targetGameFileId: tx.targetGameFileId });
      }
      if (
        (activeOrDone.status === 'PAYMENT_SUCCEEDED' || activeOrDone.status === 'XML_PROCESSING') &&
        !tx?.targetGameFileId
      ) {
        // Payment already captured: finish/retry XML without charging again.
        const outcome = await this.runXmlUpdate(activeOrDone, purchase, gameFile);
        const latest = (await this.payments.findById(activeOrDone.paymentId)) ?? activeOrDone;
        return toPublicPayment(latest, extrasFromOutcome(outcome));
      }
      return toPublicPayment(activeOrDone, {
        targetGameFileId: tx?.targetGameFileId ?? undefined,
      });
    }

    const attempt = existingOrders.filter((p) => p.status === 'FAILED').length + 1;
    const idempotencyKey = buildIdempotencyKey(
      input.userId,
      input.gameFileId,
      input.packageId,
      attempt,
    );
    const duplicateKey = await this.payments.findByIdempotencyKey(idempotencyKey);
    if (duplicateKey) return toPublicPayment(duplicateKey);

    const timestamp = new Date(this.now());
    const paymentId = randomUUID();
    const transactionId = randomUUID();

    // Discount is resolved and reserved server-side before charging.
    const clanId = input.clanId ?? (this.users ? (await this.users.findById(input.userId))?.clanId ?? null : null);
    const appliedCampaign = this.campaigns
      ? await this.campaigns.reserveForPayment({
          userId: input.userId,
          clanId,
          paymentId,
          transactionId,
          originalPrice: purchase.price,
          campaignCode: input.campaignCode,
          now: timestamp,
        })
      : null;
    const finalPrice = appliedCampaign?.finalPrice ?? purchase.price;

    const record: PaymentRecord = {
      paymentId,
      transactionId,
      userId: input.userId,
      gameFileId: input.gameFileId,
      packageId: input.packageId,
      categoryId: purchase.category.id,
      planCode,
      amount: purchase.totalAmount,
      price: purchase.price,
      finalPrice,
      currency: null,
      idempotencyKey,
      status: 'PENDING',
      providerReference: null,
      failureReason: null,
      campaignId: appliedCampaign?.campaignId ?? null,
      campaignName: appliedCampaign?.name ?? null,
      discountRate: appliedCampaign?.discountRate ?? null,
      discountAmount: appliedCampaign?.discountAmount ?? null,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    let reservationFinalized = false;
    try {
      await this.payments.insert(record);
      await this.transactions.insert({
        transactionId,
        paymentId,
        userId: input.userId,
        gameFileId: input.gameFileId,
        targetGameFileId: null,
        status: 'PENDING',
        steps: [{ status: 'PENDING', at: timestamp }],
        createdAt: timestamp,
        updatedAt: timestamp,
      });

      await this.setStatus(record, 'PAYMENT_PROCESSING');

      // 4. Charge via backend-managed LangueEdu client; success is verified backend-side.
      const result = await this.gateway.charge({
        planCode,
        idempotencyKey,
        ...(input.paymentToken ? { paymentToken: input.paymentToken } : {}),
        ...(finalPrice !== purchase.price ? { amount: finalPrice } : {}),
      });

      if (!result.succeeded) {
        await this.setStatus(record, 'FAILED', { failureReason: result.reason });
        if (appliedCampaign && this.campaigns) {
          await this.campaigns.releaseReservation({
            campaignId: appliedCampaign.campaignId,
            userId: input.userId,
            paymentId,
          });
        }
        return toPublicPayment({ ...record, status: 'FAILED', failureReason: result.reason });
      }

      // Discount is consumed only after successful payment.
      if (appliedCampaign && this.campaigns) {
        await this.campaigns.finalizeReservation({
          campaignId: appliedCampaign.campaignId,
          userId: input.userId,
          paymentId,
        });
        reservationFinalized = true;
      }

      // 5. Payment succeeded; now run the 12-step XML update chain (madde 8).
      await this.setStatus(record, 'PAYMENT_SUCCEEDED', {
        providerReference: result.providerReference,
      });
      const paidRecord: PaymentRecord = {
        ...record,
        status: 'PAYMENT_SUCCEEDED',
        providerReference: result.providerReference,
      };
      const outcome = await this.runXmlUpdate(paidRecord, purchase, gameFile);
      const latest = (await this.payments.findById(record.paymentId)) ?? paidRecord;
      return toPublicPayment(latest, extrasFromOutcome(outcome));
    } catch (err) {
      if (appliedCampaign && this.campaigns && !reservationFinalized) {
        try {
          await this.campaigns.releaseReservation({
            campaignId: appliedCampaign.campaignId,
            userId: input.userId,
            paymentId,
          });
        } catch {
          // best-effort compensation; reservation can be reconciled manually
        }
      }
      throw err;
    }
  }

  async getOwned(paymentId: string, userId: string): Promise<PublicPayment> {
    const record = await this.payments.findById(paymentId);
    if (!record || record.userId !== userId) throw notFound('Odeme bulunamadi');
    const tx = await this.transactions.findById(record.transactionId);
    return toPublicPayment(record, {
      targetGameFileId: tx?.targetGameFileId ?? undefined,
    });
  }

  async listByUser(userId: string): Promise<PublicPayment[]> {
    const records = await this.payments.findByUser(userId);
    return records
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .map((record) => toPublicPayment(record));
  }

  private async runXmlUpdate(
    record: PaymentRecord,
    purchase: ResolvedPurchase,
    gameFile: GameFileRecord,
  ): Promise<XmlUpdateOutcome | null> {
    const inflight = this.xmlInFlight.get(record.paymentId);
    if (inflight) return inflight;

    const task = (async (): Promise<XmlUpdateOutcome | null> => {
      try {
        await this.setStatus(record, 'XML_PROCESSING');
        const outcome = await this.xmlProcessor.update({
          paymentId: record.paymentId,
          userId: record.userId,
          cityId: gameFile.cityId,
          gameId: gameFile.gameId,
          gameFileId: record.gameFileId,
          categoryId: record.categoryId,
          purchase,
        });
        await this.transactions.setTargetGameFile(record.transactionId, outcome.targetGameFileId);
        await this.setStatus(record, 'COMPLETED');
        return outcome;
      } catch {
        // Payment was already captured: keep payment status PAYMENT_SUCCEEDED so
        // a retry can finish XML without a second charge; transaction records FAILED.
        await this.payments.updateStatus(record.paymentId, 'PAYMENT_SUCCEEDED', {
          failureReason: 'XML_PROCESSING_FAILED',
        });
        await this.transactions.appendStep(record.transactionId, {
          status: 'FAILED',
          at: new Date(this.now()),
          detail: 'XML_PROCESSING_FAILED',
        });
        return null;
      }
    })().finally(() => {
      this.xmlInFlight.delete(record.paymentId);
    });

    this.xmlInFlight.set(record.paymentId, task);
    return task;
  }

  private async setStatus(
    record: PaymentRecord,
    status: OrderStatus,
    patch: Partial<Pick<PaymentRecord, 'providerReference' | 'failureReason'>> = {},
  ): Promise<void> {
    const at = new Date(this.now());
    await this.payments.updateStatus(record.paymentId, status, patch);
    await this.transactions.appendStep(record.transactionId, { status, at });
  }
}
