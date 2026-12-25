export interface CatalogPackage {
  id: string;
  title: string;
  amount: number;
  bonus: string;
  price: number;
  badge?: string;
}

export interface CatalogCategory {
  id: string;
  name: string;
  icon?: string;
  eyebrow?: string;
  unitLabel?: string;
  unitRatePer1000?: number;
  defaultCustom?: number;
  min?: number;
  max?: number;
  step?: number;
  quickSteps?: number[];
  packages: CatalogPackage[];
}

export interface CatalogBrand {
  name: string;
  game?: string;
  tagline?: string;
  connectTitle?: string;
  connectDescription?: string;
}

export interface CatalogTown {
  tag?: string;
  name?: string;
  level?: number;
}

export interface Catalog {
  brand?: CatalogBrand;
  login?: Record<string, unknown>;
  town?: CatalogTown;
  giftActions?: Array<Record<string, unknown>>;
  categories: CatalogCategory[];
  [key: string]: unknown;
}

export interface ResolvedPackage {
  category: CatalogCategory;
  package: CatalogPackage;
}

/** Backend-side resolved package: frontend can never choose these values. */
export interface ResolvedPurchase {
  category: CatalogCategory;
  package: CatalogPackage;
  /** amount + bonus, the exact delta applied to the XML resource. */
  totalAmount: number;
  bonusAmount: number;
  /** Price comes exclusively from catalog.json. */
  price: number;
}

/** Single source of truth for packages, loaded from CATALOG_URL. */
export interface CatalogService {
  getCatalog(): Promise<Catalog>;
  findPackage(packageId: string): Promise<ResolvedPackage>;
  resolvePurchase(packageId: string): Promise<ResolvedPurchase>;
}
