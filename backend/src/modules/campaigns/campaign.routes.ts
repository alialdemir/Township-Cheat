import { Router, type RequestHandler } from 'express';
import { badRequest, forbidden } from '../../shared/errors.js';
import { asyncHandler } from '../../shared/http.js';
import type { CampaignService, CreateCampaignInput, UpdateCampaignInput } from './campaign.types.js';
import type { PaymentRepository } from '../payments/payment.types.js';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseCreateBody(body: unknown): CreateCampaignInput {
  if (!isRecord(body)) throw badRequest('JSON obje bekleniyor');
  return {
    name: String(body.name ?? ''),
    type: body.type as CreateCampaignInput['type'],
    discountRate: Number(body.discountRate),
    usageLimit: Number(body.usageLimit),
    startsAt: new Date(String(body.startsAt ?? '')),
    endsAt: new Date(String(body.endsAt ?? '')),
    active: body.active !== false,
    description: typeof body.description === 'string' ? body.description : null,
    clanId: typeof body.clanId === 'string' ? body.clanId : null,
    userId: typeof body.userId === 'string' ? body.userId : null,
  };
}

function parseUpdateBody(body: unknown): UpdateCampaignInput {
  if (!isRecord(body)) throw badRequest('JSON obje bekleniyor');
  const out: UpdateCampaignInput = {};
  if ('name' in body) out.name = String(body.name ?? '');
  if ('type' in body) out.type = body.type as UpdateCampaignInput['type'];
  if ('discountRate' in body) out.discountRate = Number(body.discountRate);
  if ('usageLimit' in body) out.usageLimit = Number(body.usageLimit);
  if ('startsAt' in body) out.startsAt = new Date(String(body.startsAt ?? ''));
  if ('endsAt' in body) out.endsAt = new Date(String(body.endsAt ?? ''));
  if ('active' in body) out.active = Boolean(body.active);
  if ('description' in body) out.description = typeof body.description === 'string' ? body.description : null;
  if ('clanId' in body) out.clanId = typeof body.clanId === 'string' ? body.clanId : null;
  if ('userId' in body) out.userId = typeof body.userId === 'string' ? body.userId : null;
  return out;
}

/** Simple admin guard. Configure ADMIN_API_KEY to enable campaign management endpoints. */
export function requireAdmin(adminApiKey: string | null): RequestHandler {
  return (req, _res, next) => {
    if (!adminApiKey) {
      next(forbidden('Admin API anahtari yapilandirilmamis'));
      return;
    }
    const provided = req.header('x-admin-key') ?? '';
    if (provided !== adminApiKey) {
      next(forbidden('Gecersiz admin anahtari'));
      return;
    }
    next();
  };
}

export function createCampaignRoutes(
  campaigns: CampaignService,
  requireAdminAuth: RequestHandler,
  payments?: Pick<PaymentRepository, 'findById'>,
): Router {
  const router = Router();
  router.use(requireAdminAuth);

  router.post(
    '/',
    asyncHandler(async (req, res) => {
      const campaign = await campaigns.create(parseCreateBody(req.body));
      res.status(201).json({ campaign });
    }),
  );

  router.get(
    '/',
    asyncHandler(async (_req, res) => {
      res.json({ campaigns: await campaigns.list() });
    }),
  );

  router.get(
    '/:campaignId',
    asyncHandler(async (req, res) => {
      res.json({ campaign: await campaigns.get(String(req.params.campaignId)) });
    }),
  );

  router.patch(
    '/:campaignId',
    asyncHandler(async (req, res) => {
      const campaign = await campaigns.update(String(req.params.campaignId), parseUpdateBody(req.body));
      res.json({ campaign });
    }),
  );

  router.post(
    '/:campaignId/deactivate',
    asyncHandler(async (req, res) => {
      const campaign = await campaigns.deactivate(String(req.params.campaignId));
      res.json({ campaign });
    }),
  );

  router.get(
    '/:campaignId/usages',
    asyncHandler(async (req, res) => {
      const usages = await campaigns.listUsages(String(req.params.campaignId));
      const enriched = payments
        ? await Promise.all(usages.map(async (u) => {
            const payment = await payments.findById(u.paymentId);
            return {
              ...u,
              payment: payment ? {
                paymentId: payment.paymentId,
                status: payment.status,
                price: payment.price,
                finalPrice: payment.finalPrice ?? payment.price,
                discountAmount: payment.discountAmount ?? null,
                providerReference: payment.providerReference,
                createdAt: payment.createdAt,
              } : null,
            };
          }))
        : usages;
      res.json({ usages: enriched });
    }),
  );

  return router;
}
