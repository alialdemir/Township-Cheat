import { Router, type RequestHandler } from 'express';
import { badRequest } from '../../shared/errors.js';
import { asyncHandler } from '../../shared/http.js';
import type { InitiatePaymentInput, PaymentService } from './payment.service.js';

const ALLOWED_FIELDS = new Set(['packageId', 'gameFileId', 'paymentToken', 'campaignCode']);

/** Strictly rejects client-supplied pricing, plan, XML or raw card fields. */
function parseInitiateBody(body: unknown): {
  packageId: string;
  gameFileId: string;
  paymentToken?: string;
  campaignCode?: string;
} {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw badRequest('JSON obje bekleniyor');
  }
  const record = body as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    if (!ALLOWED_FIELDS.has(key)) {
      throw badRequest(`Bu alan istemci tarafindan gonderilemez: ${key}`, 'FORBIDDEN_FIELD');
    }
  }
  const packageId = record.packageId;
  const gameFileId = record.gameFileId;
  if (typeof packageId !== 'string' || !/^[A-Za-z0-9_-]{1,64}$/.test(packageId)) {
    throw badRequest('Gecersiz packageId');
  }
  if (typeof gameFileId !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(gameFileId)) {
    throw badRequest('Gecersiz gameFileId');
  }
  const paymentToken = record.paymentToken;
  if (paymentToken !== undefined && (typeof paymentToken !== 'string' || paymentToken.length > 1024)) {
    throw badRequest('Gecersiz paymentToken');
  }
  const campaignCode = record.campaignCode;
  if (campaignCode !== undefined && (typeof campaignCode !== 'string' || campaignCode.length > 64)) {
    throw badRequest('Gecersiz kupon kodu');
  }
  return {
    packageId,
    gameFileId,
    ...(paymentToken ? { paymentToken } : {}),
    ...(typeof campaignCode === 'string' && campaignCode.trim() ? { campaignCode: campaignCode.trim() } : {}),
  };
}

export function createPaymentRoutes(payments: PaymentService, requireAuth: RequestHandler): Router {
  const router = Router();
  router.use(requireAuth);

  // POST /api/payments — client sends ONLY packageId + gameFileId (+ optional hosted paymentToken).
  router.post(
    '/',
    asyncHandler(async (req, res) => {
      const input: InitiatePaymentInput = {
        ...parseInitiateBody(req.body),
        userId: req.auth!.sub,
        cityId: req.auth!.cityId,
        gameId: req.auth!.gameId,
        clanId: req.auth!.clanId ?? null,
      };
      const payment = await payments.initiate(input);
      res.status(payment.status === 'FAILED' ? 402 : 200).json({ payment });
    }),
  );

  // GET /api/payments — payment history (failures included, no card data)
  router.get(
    '/',
    asyncHandler(async (req, res) => {
      res.json({ payments: await payments.listByUser(req.auth!.sub) });
    }),
  );

  // GET /api/payments/:paymentId
  router.get(
    '/:paymentId',
    asyncHandler(async (req, res) => {
      const payment = await payments.getOwned(String(req.params.paymentId), req.auth!.sub);
      res.json({ payment });
    }),
  );

  return router;
}
