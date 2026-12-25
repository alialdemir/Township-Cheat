import type { ResolvedPurchase } from '../catalog/catalog.service.js';
import { badRequest } from '../../shared/errors.js';
import { GoldResourceUpdater } from './gold-resource-updater.js';
import type { IResourceUpdater, ResourceUpdateResult } from './i-resource-updater.js';
import { TCashResourceUpdater } from './tcash-resource-updater.js';

/** Resolves the XML resource strategy for a catalog category. */
export class ResourceUpdaterRegistry {
  private readonly updaters = new Map<string, IResourceUpdater>();

  constructor(updaters: IResourceUpdater[] = [new GoldResourceUpdater(), new TCashResourceUpdater()]) {
    for (const updater of updaters) {
      this.updaters.set(updater.categoryId, updater);
    }
  }

  register(updater: IResourceUpdater): void {
    this.updaters.set(updater.categoryId, updater);
  }

  get(categoryId: string): IResourceUpdater {
    const updater = this.updaters.get(categoryId);
    if (!updater) {
      throw badRequest(`Desteklenmeyen kategori: ${categoryId}`, 'UNSUPPORTED_CATEGORY');
    }
    return updater;
  }

  /** Applies a backend-resolved purchase to decoded XML via the category strategy. */
  applyPurchase(categoryId: string, xml: Buffer, purchase: ResolvedPurchase): ResourceUpdateResult {
    const updater = this.get(categoryId);
    return updater.apply(xml, updater.buildDelta(purchase));
  }
}
