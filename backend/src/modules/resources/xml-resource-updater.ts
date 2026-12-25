import type { ResolvedPurchase } from '../catalog/catalog.service.js';
import {
  applyResourceDelta,
  type CurrencyState,
  type ResourceDelta,
} from '../xml/resource-updater.js';
import type { IResourceUpdater, ResourceUpdateResult } from './i-resource-updater.js';

/** Shared XML mechanics; subclasses choose which resource the catalog delta targets. */
export abstract class XmlResourceUpdater implements IResourceUpdater {
  abstract readonly categoryId: string;
  abstract buildDelta(purchase: ResolvedPurchase): ResourceDelta;

  apply(xml: Buffer, delta: ResourceDelta): ResourceUpdateResult {
    const { xml: updated, before, after } = applyResourceDelta(xml, delta);
    return { xml: updated, before, after: after as CurrencyState };
  }
}
