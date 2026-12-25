import type { LangueEduApiClient } from '../../infrastructure/langueedu/langueedu-api-client.js';

export interface PaymentGatewayRequest {
  planCode: string;
  idempotencyKey: string;
  /** Opaque token from a PCI-compliant hosted payment/tokenization flow. */
  paymentToken?: string;
  /** Final amount after server-side discount. Omitted when no discount applies. */
  amount?: number;
}

export type PaymentGatewayResult =
  | { succeeded: true; providerReference: string | null }
  | { succeeded: false; reason: 'PAYMENT_DECLINED' | 'UNVERIFIED_RESPONSE' | 'SERVICE_UNAVAILABLE' };

export interface PaymentGateway {
  charge(request: PaymentGatewayRequest): Promise<PaymentGatewayResult>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

const SUCCESS_STATUSES = new Set(['SUCCEEDED', 'PAYMENT_SUCCEEDED', 'APPROVED', 'COMPLETED', 'SUCCESS']);

/** Backend-verified LangueEdu payment transport; never trusts client-reported success. */
export class LangueEduPaymentGateway implements PaymentGateway {
  constructor(private readonly client: LangueEduApiClient) {}

  async charge(request: PaymentGatewayRequest): Promise<PaymentGatewayResult> {
    const body: Record<string, unknown> = {
      planCode: request.planCode,
      seatCount: 1,
      currency: null,
      idempotencyKey: request.idempotencyKey,
    };
    if (request.paymentToken) body.paymentToken = request.paymentToken;
    if (typeof request.amount === 'number') body.amount = request.amount;

    try {
      // Response body is never logged: it can contain sensitive payment data.
      const response = await this.client.post<unknown>('/api/Payments', {
        body,
        headers: {
          'x-learned-language': 'en',
          'accept-language': 'en',
        },
      });
      return verifyPaymentResponse(response);
    } catch {
      return { succeeded: false, reason: 'SERVICE_UNAVAILABLE' };
    }
  }
}

/** Strict backend-side verification of the LangueEdu payment result. */
export function verifyPaymentResponse(response: unknown): PaymentGatewayResult {
  const root = isRecord(response) ? response : {};
  const data = isRecord(root.data) ? root.data : {};
  const sources = [root, data];

  const providerReference = sources
    .map((s) => s.paymentId ?? s.transactionId ?? s.reference ?? s.id)
    .find((v): v is string => typeof v === 'string' && v.trim().length > 0 && v.length <= 128)
    ?.trim() ?? null;

  for (const src of sources) {
    const status = src.status ?? src.paymentStatus;
    if (typeof status === 'string') {
      const normalized = status.trim().toUpperCase();
      if (SUCCESS_STATUSES.has(normalized)) return { succeeded: true, providerReference };
      if (normalized === 'FAILED' || normalized === 'DECLINED' || normalized === 'CANCELLED') {
        return { succeeded: false, reason: 'PAYMENT_DECLINED' };
      }
    }
    const flag = src.success ?? src.isSuccess ?? src.paid ?? src.approved;
    if (flag === true) return { succeeded: true, providerReference };
    if (flag === false) return { succeeded: false, reason: 'PAYMENT_DECLINED' };
  }

  // Ambiguous or empty response: never assume payment succeeded.
  return { succeeded: false, reason: 'UNVERIFIED_RESPONSE' };
}
