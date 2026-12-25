import { Router } from 'express';
import { asyncHandler } from '../../shared/http.js';
import type { CatalogService } from './catalog.types.js';

/** Public read-only view of the same catalog.json used for payment validation. */
export function createCatalogRoutes(catalog: CatalogService): Router {
  const router = Router();

  router.get(
    '/',
    asyncHandler(async (_req, res) => {
      res.json(await catalog.getCatalog());
    }),
  );

  return router;
}
