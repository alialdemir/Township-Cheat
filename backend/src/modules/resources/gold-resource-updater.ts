import type { ResolvedPurchase } from '../catalog/catalog.service.js';
import type { ResourceDelta } from '../xml/resource-updater.js';
import { XmlResourceUpdater } from './xml-resource-updater.js';

/** `gold` category -> `money` XML field (additive). */
export class GoldResourceUpdater extends XmlResourceUpdater {
  readonly categoryId = 'gold';

  buildDelta(purchase: ResolvedPurchase): ResourceDelta {
    return { gold: purchase.totalAmount };
  }
}
