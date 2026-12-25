import { AppError } from '../../shared/errors.js';
import type { Catalog } from '../catalog/catalog.types.js';

/**
 * Explicit packageId -> LangueEdu planCode mapping (madde 7).
 *
 * Values are kept in one backend-only place and never sent to the frontend.
 * When the live LangueEdu plan catalogue contract is confirmed, update the
 * values here; any catalog package without an explicit entry fails closed.
 */
export const PACKAGE_PLAN_CODES: Readonly<Record<string, string>> = {
  'gold-1': 'gold-1',
  'gold-2': 'gold-2',
  'gold-3': 'gold-3',
  'gold-4': 'gold-4',
  'gold-5': 'gold-5',
  'gold-6': 'gold-6',
  'cash-1': 'cash-1',
  'cash-2': 'cash-2',
  'cash-3': 'cash-3',
  'cash-4': 'cash-4',
  'cash-5': 'cash-5',
  'cash-6': 'cash-6',
};

export function resolvePlanCode(packageId: string): string {
  const planCode = PACKAGE_PLAN_CODES[packageId];
  if (!planCode) {
    throw new AppError(502, 'PLAN_CODE_MISSING', `Paket icin planCode tanimli degil: ${packageId}`);
  }
  return planCode;
}

/** Ensures every package in the catalog has an explicit, verified plan mapping. */
export function assertCatalogPlanCodes(catalog: Catalog): void {
  for (const category of catalog.categories) {
    for (const pkg of category.packages) {
      resolvePlanCode(pkg.id);
    }
  }
}
