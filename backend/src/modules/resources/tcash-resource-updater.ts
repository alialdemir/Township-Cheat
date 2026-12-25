import type { ResolvedPurchase } from '../catalog/catalog.service.js';
import type { ResourceDelta } from '../xml/resource-updater.js';
import { XmlResourceUpdater } from './xml-resource-updater.js';

/** `tcash` category -> `moneyCash` XML field; GHash is recomputed by the shared updater. */
export class TCashResourceUpdater extends XmlResourceUpdater {
  readonly categoryId = 'tcash';

  buildDelta(purchase: ResolvedPurchase): ResourceDelta {
    return { tcash: purchase.totalAmount };
  }
}
