import type { ResolvedPurchase } from '../catalog/catalog.service.js';
import type { CurrencyState, ResourceDelta } from '../xml/resource-updater.js';

export interface ResourceUpdateResult {
  xml: Buffer;
  before: CurrencyState;
  after: CurrencyState;
}

/**
 * Category-specific XML resource strategy.
 *
 * Adding a new catalog category only requires registering a new implementation;
 * order, payment and HTTP layers stay unchanged (madde 5).
 */
export interface IResourceUpdater {
  readonly categoryId: string;

  /** Backend-computed additive delta; never accepts client-supplied amounts. */
  buildDelta(purchase: ResolvedPurchase): ResourceDelta;

  /** Applies the delta to decoded GameInfo.xml without touching other bytes. */
  apply(xml: Buffer, delta: ResourceDelta): ResourceUpdateResult;
}
