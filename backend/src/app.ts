import cors from 'cors';
import express, { type Express } from 'express';
import type { Container } from './container.js';
import { createAuthRoutes } from './modules/auth/auth.routes.js';
import { createCatalogRoutes } from './modules/catalog/catalog.routes.js';
import { createGameFileRoutes } from './modules/game-files/game-file.routes.js';
import { createPaymentRoutes } from './modules/payments/payment.routes.js';
import { createCampaignRoutes } from './modules/campaigns/campaign.routes.js';
import { errorHandler } from './shared/errors.js';

export function createApp(container: Container): Express {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', env: container.env.nodeEnv });
  });

  app.use('/api/catalog', createCatalogRoutes(container.catalog));
  app.use('/api/auth', createAuthRoutes(container.authentication, container.auth));
  app.use('/api/game-files', createGameFileRoutes(container.gameFiles, container.auth));
  app.use('/api/payments', createPaymentRoutes(container.payments, container.auth));
  app.use('/api/admin/campaigns', createCampaignRoutes(container.campaigns, container.adminAuth, container.paymentRecords));

  // Auth is applied per-route via container.auth so public routes stay public.

  app.use(errorHandler);
  return app;
}
