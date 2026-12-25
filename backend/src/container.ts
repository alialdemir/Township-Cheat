import type { RequestHandler } from 'express';
import type { Env } from './config/env.js';
import { requireAuth } from './infrastructure/auth/auth.middleware.js';
import { JwtService } from './infrastructure/auth/jwt.js';
import { MongoConnection } from './infrastructure/database/mongo.js';
import { HttpLangueEduAuth } from './infrastructure/langueedu/langueedu-auth.js';
import { LangueEduApiClient } from './infrastructure/langueedu/langueedu-api-client.js';
import { AuthService } from './modules/auth/auth.service.js';
import { HttpCatalogService } from './modules/catalog/catalog.service.js';
import type { CatalogService } from './modules/catalog/catalog.types.js';
import { GameFileService } from './modules/game-files/game-file.service.js';
import { ResourceUpdaterRegistry } from './modules/resources/resource-updater-registry.js';
import { GridFsGameFileRepository } from './modules/game-files/game-file.repository.js';
import { GameInfoXmlEngine } from './modules/xml/xml-engine.service.js';
import { GridFsXmlUpdateProcessor } from './modules/xml/xml-update.processor.js';
import { LangueEduPaymentGateway } from './modules/payments/payment-gateway.js';
import { OrderPaymentService } from './modules/payments/payment.service.js';
import { MongoPaymentRepository } from './modules/payments/payment.repository.js';
import { MongoTransactionRepository } from './modules/transactions/transaction.repository.js';
import { MongoUserRepository } from './modules/users/user.repository.js';
import { UserService } from './modules/users/user.service.js';
import { MongoCampaignRepository, MongoCampaignUsageRepository } from './modules/campaigns/campaign.repository.js';
import { DefaultCampaignService } from './modules/campaigns/campaign.service.js';
import type { CampaignService } from './modules/campaigns/campaign.types.js';
import { requireAdmin } from './modules/campaigns/campaign.routes.js';

/** Composition root: wires infrastructure and independent domain services. */
export interface Container {
  env: Env;
  mongo: MongoConnection;
  jwt: JwtService;
  auth: RequestHandler;
  adminAuth: RequestHandler;
  langueEdu: LangueEduApiClient;
  xmlEngine: GameInfoXmlEngine;
  catalog: CatalogService;
  resourceUpdaters: ResourceUpdaterRegistry;
  authentication: AuthService;
  users: UserService;
  gameFiles: GameFileService;
  payments: OrderPaymentService;
  paymentRecords: MongoPaymentRepository;
  transactions: MongoTransactionRepository;
  campaigns: CampaignService;
}

export function createContainer(env: Env): Container {
  const mongo = new MongoConnection(env.mongodbUri, env.mongodbDatabase);
  const jwt = new JwtService(env.jwtSecret, env.jwtExpiresIn);
  const langueEduAuth = new HttpLangueEduAuth(env.langueEdu);
  const langueEdu = new LangueEduApiClient(env.langueEdu.baseUrl, langueEduAuth);
  const xmlEngine = new GameInfoXmlEngine();
  const catalog = new HttpCatalogService(env.catalogUrl);
  const users = new UserService(new MongoUserRepository(mongo));
  const gameFiles = new GameFileService(new GridFsGameFileRepository(mongo, env.maxUploadBytes));
  const resourceUpdaters = new ResourceUpdaterRegistry();
  const paymentRecords = new MongoPaymentRepository(mongo);
  const transactions = new MongoTransactionRepository(mongo);
  const campaignRepo = new MongoCampaignRepository(mongo);
  const campaignUsages = new MongoCampaignUsageRepository(mongo);
  const campaigns = new DefaultCampaignService(campaignRepo, campaignUsages);

  return {
    env,
    mongo,
    jwt,
    auth: requireAuth(jwt),
    adminAuth: requireAdmin(env.adminApiKey),
    langueEdu,
    xmlEngine,
    catalog,
    resourceUpdaters,
    authentication: new AuthService(
      xmlEngine,
      users,
      gameFiles,
      (payload) => jwt.sign(payload),
      env.maxUploadBytes,
    ),
    users,
    gameFiles,
    paymentRecords,
    transactions,
    campaigns,
    payments: new OrderPaymentService(
      paymentRecords,
      transactions,
      catalog,
      gameFiles,
      new LangueEduPaymentGateway(langueEdu),
      new GridFsXmlUpdateProcessor(
        gameFiles,
        xmlEngine,
        resourceUpdaters,
        env.maxUploadBytes,
      ),
      campaigns,
      new MongoUserRepository(mongo),
    ),
  };
}
