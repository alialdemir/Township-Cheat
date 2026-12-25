import { badRequest, AppError } from '../../shared/errors.js';
import type {
  Catalog,
  CatalogCategory,
  CatalogPackage,
  CatalogService,
  ResolvedPackage,
  ResolvedPurchase,
} from './catalog.types.js';

export type { ResolvedPurchase } from './catalog.types.js';

const CACHE_TTL_MS = 60_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function requireString(value: unknown, field: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new AppError(502, 'CATALOG_INVALID', `Katalog alanı gecersiz: ${field}`);
  }
  return value.trim();
}

function requirePositiveInteger(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value <= 0) {
    throw new AppError(502, 'CATALOG_INVALID', `Katalog alanı gecersiz: ${field}`);
  }
  return value;
}

function requirePositivePrice(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    throw new AppError(502, 'CATALOG_INVALID', `Katalog alanı gecersiz: ${field}`);
  }
  return value;
}

/** Parses catalog bonus text like "+1.500 Bonus Altın" into 1500. */
export function parseBonusAmount(bonus: unknown, field: string): number {
  if (bonus === undefined || bonus === null || bonus === '') return 0;
  if (typeof bonus !== 'string') {
    throw new AppError(502, 'CATALOG_INVALID', `Bonus alani gecersiz: ${field}`);
  }
  const m = /\+?\s*(\d[\d.]*)/.exec(bonus.trim());
  if (!m) {
    throw new AppError(502, 'CATALOG_INVALID', `Bonus alani cozulemedi: ${field}`);
  }
  const raw = m[1];
  if (/^\d{1,3}(\.\d{3})+$/.test(raw)) {
    return Number(raw.replace(/\./g, ''));
  }
  if (raw.includes('.') || !/^\d+$/.test(raw)) {
    throw new AppError(502, 'CATALOG_INVALID', `Bonus alani gecersiz: ${field}`);
  }
  return Number(raw);
}

function validateCatalog(input: unknown): Catalog {
  if (!isRecord(input) || !Array.isArray(input.categories) || input.categories.length === 0) {
    throw new AppError(502, 'CATALOG_INVALID', 'Katalog yapisi gecersiz');
  }

  const categoryIds = new Set<string>();
  const packageIds = new Set<string>();
  const categories: CatalogCategory[] = input.categories.map((rawCategory, ci) => {
    if (!isRecord(rawCategory)) {
      throw new AppError(502, 'CATALOG_INVALID', `Kategori gecersiz: ${ci}`);
    }
    const id = requireString(rawCategory.id, `categories[${ci}].id`);
    if (categoryIds.has(id)) {
      throw new AppError(502, 'CATALOG_INVALID', `Yinelenen kategori: ${id}`);
    }
    categoryIds.add(id);
    requireString(rawCategory.name, `categories[${ci}].name`);

    if (!Array.isArray(rawCategory.packages)) {
      throw new AppError(502, 'CATALOG_INVALID', `Paket listesi gecersiz: ${id}`);
    }
    const packages: CatalogPackage[] = rawCategory.packages.map((rawPkg, pi) => {
      const field = `categories[${ci}].packages[${pi}]`;
      if (!isRecord(rawPkg)) {
        throw new AppError(502, 'CATALOG_INVALID', `Paket gecersiz: ${field}`);
      }
      const pkgId = requireString(rawPkg.id, `${field}.id`);
      if (packageIds.has(pkgId)) {
        throw new AppError(502, 'CATALOG_INVALID', `Yinelenen paket: ${pkgId}`);
      }
      packageIds.add(pkgId);
      requireString(rawPkg.title, `${field}.title`);
      requirePositiveInteger(rawPkg.amount, `${field}.amount`);
      parseBonusAmount(rawPkg.bonus, `${field}.bonus`);
      requirePositivePrice(rawPkg.price, `${field}.price`);
      if (rawPkg.badge !== undefined && typeof rawPkg.badge !== 'string') {
        throw new AppError(502, 'CATALOG_INVALID', `${field}.badge gecersiz`);
      }
      return {
        id: pkgId,
        title: String(rawPkg.title).trim(),
        amount: rawPkg.amount as number,
        bonus: typeof rawPkg.bonus === 'string' ? rawPkg.bonus : '',
        price: rawPkg.price as number,
        ...(typeof rawPkg.badge === 'string' ? { badge: rawPkg.badge } : {}),
      };
    });

    return {
      id,
      name: String(rawCategory.name).trim(),
      ...(typeof rawCategory.icon === 'string' ? { icon: rawCategory.icon } : {}),
      ...(typeof rawCategory.eyebrow === 'string' ? { eyebrow: rawCategory.eyebrow } : {}),
      ...(typeof rawCategory.unitLabel === 'string' ? { unitLabel: rawCategory.unitLabel } : {}),
      ...(typeof rawCategory.unitRatePer1000 === 'number'
        ? { unitRatePer1000: rawCategory.unitRatePer1000 }
        : {}),
      ...(typeof rawCategory.defaultCustom === 'number'
        ? { defaultCustom: rawCategory.defaultCustom }
        : {}),
      ...(typeof rawCategory.min === 'number' ? { min: rawCategory.min } : {}),
      ...(typeof rawCategory.max === 'number' ? { max: rawCategory.max } : {}),
      ...(typeof rawCategory.step === 'number' ? { step: rawCategory.step } : {}),
      ...(Array.isArray(rawCategory.quickSteps)
        ? { quickSteps: rawCategory.quickSteps.filter((v): v is number => typeof v === 'number') }
        : {}),
      packages,
    };
  });

  const brand = isRecord(input.brand)
    ? {
        name: requireString(input.brand.name, 'brand.name'),
        ...(typeof input.brand.game === 'string' ? { game: input.brand.game } : {}),
        ...(typeof input.brand.tagline === 'string' ? { tagline: input.brand.tagline } : {}),
        ...(typeof input.brand.connectTitle === 'string' ? { connectTitle: input.brand.connectTitle } : {}),
        ...(typeof input.brand.connectDescription === 'string' ? { connectDescription: input.brand.connectDescription } : {}),
      }
    : undefined;

  const town = isRecord(input.town)
    ? {
        ...(typeof input.town.tag === 'string' ? { tag: input.town.tag } : {}),
        ...(typeof input.town.name === 'string' ? { name: input.town.name } : {}),
        ...(typeof input.town.level === 'number' ? { level: input.town.level } : {}),
      }
    : undefined;

  return {
    ...(brand ? { brand } : {}),
    ...(isRecord(input.login) ? { login: input.login } : {}),
    ...(town ? { town } : {}),
    ...(Array.isArray(input.giftActions) ? { giftActions: input.giftActions as Array<Record<string, unknown>> } : {}),
    categories,
  };
}

/**
 * Fetches the single source of truth from CATALOG_URL (ENV).
 * All package lookup, amount/bonus/price resolution happens here in the backend.
 */
export class HttpCatalogService implements CatalogService {
  private cached: Catalog | null = null;
  private cachedAt = 0;
  private inflight: Promise<Catalog> | null = null;

  constructor(
    private readonly catalogUrl: string,
    private readonly fetchImpl: typeof fetch = fetch,
    private readonly ttlMs: number = CACHE_TTL_MS,
  ) {}

  async getCatalog(): Promise<Catalog> {
    if (this.cached && Date.now() - this.cachedAt < this.ttlMs) return this.cached;
    if (this.inflight) return this.inflight;

    this.inflight = this.loadCatalog()
      .then((catalog) => {
        this.cached = catalog;
        this.cachedAt = Date.now();
        return catalog;
      })
      .finally(() => {
        this.inflight = null;
      });
    return this.inflight;
  }

  async findPackage(packageId: string): Promise<ResolvedPackage> {
    const catalog = await this.getCatalog();
    for (const category of catalog.categories) {
      const pkg = category.packages.find((p) => p.id === packageId);
      if (pkg) return { category, package: pkg };
    }
    throw badRequest('Paket katalogda bulunamadi', 'PACKAGE_NOT_FOUND');
  }

  /** Computes the exact billable price and XML delta from catalog data only. */
  async resolvePurchase(packageId: string): Promise<ResolvedPurchase> {
    const { category, package: pkg } = await this.findPackage(packageId);
    const bonusAmount = parseBonusAmount(pkg.bonus, pkg.id);
    const totalAmount = pkg.amount + bonusAmount;
    if (!Number.isSafeInteger(totalAmount) || totalAmount <= 0) {
      throw new AppError(502, 'CATALOG_INVALID', `Paket miktari gecersiz: ${pkg.id}`);
    }
    return {
      category,
      package: pkg,
      totalAmount,
      bonusAmount,
      price: pkg.price,
    };
  }

  private async loadCatalog(): Promise<Catalog> {
    let response: Response;
    try {
      response = await this.fetchImpl(this.catalogUrl, {
        headers: { accept: 'application/json' },
        cache: 'no-store',
      });
    } catch {
      throw new AppError(502, 'CATALOG_UNAVAILABLE', 'Katalog endpointine ulasilamadi');
    }
    if (!response.ok) {
      throw new AppError(502, 'CATALOG_UNAVAILABLE', 'Katalog endpointi hata dondurdu');
    }
    let body: unknown;
    try {
      body = await response.json();
    } catch {
      throw new AppError(502, 'CATALOG_INVALID', 'Katalog JSON formatinda degil');
    }
    return validateCatalog(body);
  }
}
