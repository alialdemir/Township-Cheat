# Township Market — `packages/config` & `packages/core` Geliştirici Taslağı

Bu not, @node_17025909875745009248 mimari planının devamı olarak **Tamagui + `@tamagui/tailwind` tasarım token'larını** (`packages/config`) ve **tip şemaları + çoklu dil (i18n) + İngilizce API katmanını** (`packages/core`) içerir.

---

## 1. `packages/config` (Tamagui + `@tamagui/tailwind`)

### 1.1. `packages/config/src/themes.ts`
`DESIGN.md` içindeki renk rolleri birebir Tamagui tema objesine aktarılır:

```ts
export const lightTheme = {
  background: '#FFFFFF',
  surface: '#FFFFFF',
  surfaceContainerLow: '#EFF5ED',
  surfaceContainer: '#EAF0E7',
  color: '#171D18',
  onSurface: '#171D18',
  onSurfaceVariant: '#3E4A40',
  borderColor: '#BDCABD',
  outlineVariant: '#BDCABD',
  inverseSurface: '#2C322C',
  inverseOnSurface: '#EDF2EA',

  primary: '#006A38',
  onPrimary: '#FFFFFF',
  primaryContainer: '#008648',

  secondary: '#904D00',
  onSecondary: '#FFFFFF',
  secondaryContainer: '#FE932C',

  tertiary: '#BA0035',
  onTertiary: '#FFFFFF',
  tertiaryContainer: '#E21E49',

  success: '#006A38',
  warning: '#904D00',
  info: '#0369A1',
} as const;
```

### 1.2. `packages/config/src/fonts.ts`
`DM Sans` (başlık ve gövde) + `JetBrains Mono` (T-Cash, Altın, XP ve fiyatlar için `tabular-nums`):

```ts
import { createFont } from 'tamagui';

export const bodyFont = createFont({
  family: 'DM Sans, system-ui, sans-serif',
  size: {
    1: 12, // label-sm
    2: 14, // body-md / label-md
    3: 16, // body-lg / title-md
    4: 18, // title-lg
    5: 22, // headline-md
    6: 28, // headline-lg
    7: 36, // display-lg
  },
  weight: {
    4: '400',
    6: '600',
    7: '700',
  },
  lineHeight: {
    1: 16,
    2: 20,
    3: 24,
    4: 26,
    5: 30,
    6: 36,
    7: 44,
  },
});

export const monoFont = createFont({
  family: 'JetBrains Mono, monospace',
  size: {
    1: 12,
    2: 14,
    3: 16,
    4: 18,
  },
  weight: {
    6: '600',
  },
  lineHeight: {
    1: 16,
    2: 20,
    3: 24,
    4: 26,
  },
});
```

### 1.3. `packages/config/src/tamagui.config.ts`
Web (`apps/next`), Mobil (`apps/expo`) ve Masaüstü (`apps/electron`) aynı config ve breakpoint'leri kullanır:

```ts
import { createTamagui, createTokens } from 'tamagui';
import { bodyFont, monoFont } from './fonts';
import { lightTheme } from './themes';

const tokens = createTokens({
  color: lightTheme,
  space: {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    8: 32,
    10: 40,
    true: 16,
  },
  size: {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    8: 32,
    10: 40,
    true: 16,
  },
  radius: {
    0: 0,
    sm: 6,
    md: 12,
    lg: 16,
    full: 9999,
    true: 12,
  },
  zIndex: {
    0: 0,
    10: 10,
    20: 20,
    30: 30,
    40: 40,
    50: 50,
  },
});

export const tamaguiConfig = createTamagui({
  tokens,
  themes: {
    light: lightTheme,
  },
  fonts: {
    heading: bodyFont,
    body: bodyFont,
    mono: monoFont,
  },
  media: {
    sm: { maxWidth: 639 },
    md: { minWidth: 640 },
    lg: { minWidth: 1024 },
    xl: { minWidth: 1280 },
  },
});

export type AppTamaguiConfig = typeof tamaguiConfig;
```

---

## 2. `packages/core` — Domain Tipleri (`src/type/index.ts`)

Tüm backend yanıtları ve UI bileşen prop'ları bu ortak TypeScript arayüzlerini kullanır:

```ts
export type Locale = 'tr'; // İlk aşamada yalnızca Türkçe aktif; diğer diller sonradan eklenecektir.

export type OrderSyncStatus =
  | 'pending_payment'
  | 'in_depot'
  | 'syncing'
  | 'synced'
  | 'sync_failed';

export interface VillageProfile {
  userId: string;        // Örn: "TS-849201"
  villageName: string;   // Örn: "YeşilVadi Kasabası"
  ownerName: string;     // Örn: "Emre Kaya"
  coopName: string;      // Örn: "Anadolu Kooperatifi"
  level: number;
  xp: number;
  tcashBalance: number;
  goldBalance: number;
}

export interface CatalogItem {
  id: string;
  sku: string;
  category: 'tcash' | 'gold' | 'barn' | 'expansion' | 'mining';
  titleKey: string;      // i18n anahtarı
  bonusPercent?: number;
  priceTry: number;
  amount: number;
  imageUrl: string;
}

export interface CartItem {
  itemId: string;
  catalogItem: CatalogItem;
  quantity: number;
}

export interface Order {
  orderId: string;
  userId: string;
  items: CartItem[];
  totalTry: number;
  syncStatus: OrderSyncStatus;
  createdAt: string;
}

export interface DepotLedger {
  pendingGold: number;
  pendingXp: number;
  pendingItemsCount: number;
  miningPartsCount: number;
  mode: 'cloud' | 'local';
  lastCalculatedAt: string;
}

export interface FactoryAutomation {
  factoryId: string;
  nameKey: string;
  buildingCount: number;
  enabled: boolean;
  speedMultiplier: 1 | 2 | 3;
  selectedProductIds: string[];
  extraLines: number;
  queueMode: 'sequential' | 'mixed';
}

export interface FarmingAutomation {
  enabled: boolean;
  selectedCropIds: string[];
  autoReplant: boolean;
  speedMultiplier: 1 | 2 | 3;
}

export interface VehicleAutomation {
  vehicleType: 'train' | 'plane' | 'ship';
  enabled: boolean;
  autoFill: boolean;
  autoDispatch: boolean;
  extraLines: number;
  speedMultiplier: 1 | 2 | 3;
}

export interface ReferralSummary {
  myUserId: string;
  rewardTcash: number;
  rewardGold: number;
  totalInvited: number;
}
```

---

## 3. `packages/core` — Çoklu Dil Yapısı (`src/i18n/`)

> **Kural (Yalnızca `tr`):** Hiçbir bileşen içinde sabit metin tutulmaz; tüm ekranlar `useTranslation()` hook'unu kullanır. İlk aşamada **yalnızca Türkçe (`tr.json`)** sözlük oluşturulur; diğer diller (`en.json` vb.) sonradan manuel eklenecektir.

### `packages/core/src/i18n/tr.json`
```json
{
  "nav": {
    "home": "Ana Sayfa",
    "currencyPacks": "Yeşil Para & Altın",
    "itemMarket": "İtem Pazarı",
    "automationDepot": "Otomasyon & Ambar",
    "referEarn": "Davet Et Kazan",
    "socialCoop": "Sosyal & Yardım",
    "cart": "Sepet"
  },
  "header": {
    "searchPlaceholder": "Yeşil Para, Altın veya İtem ara...",
    "login": "Giriş Yap",
    "villageCode": "Köy ID",
    "level": "Seviye",
    "gold": "Altın"
  },
  "landing": {
    "heroTitle": "Township için ihtiyacınız olan her şey!",
    "downloadApp": "Desktop App İndir",
    "linkQuestion": "1. Telefonunuzdaki oyun bir hesaba bağlı mı?",
    "linkedYes": "Evet, bağlı",
    "linkedNo": "Hayır, bağlı değil"
  },
  "automation": {
    "subNav": {
      "overview": "Genel Bakış & Ambar",
      "factories": "Fabrikalar (10)",
      "farming": "Tarım & Hasat",
      "vehicles": "Taşıtlar & Lojistik"
    },
    "viewMode": {
      "card": "Kart Görünümü",
      "table": "Tablo Görünümü"
    },
    "factoryDetail": "Detay & Kuyruk",
    "extraLine": "Extra Hat",
    "sequential": "Sıralı",
    "mixed": "Karışık"
  },
  "depot": {
    "title": "Pazar Ambarı",
    "cloudMode": "Cloud Paket",
    "localMode": "Local Paket",
    "refreshDepot": "Ambarı Yenile",
    "syncToGame": "Ambardakileri Oyuna Ekle",
    "gameMustBeClosed": "Sync sırasında oyun tüm cihazlarda kapalı olmalıdır."
  },
  "legal": {
    "cookieBannerTitle": "Çerez Tercihleri",
    "acceptAll": "Tümünü Kabul Et",
    "onlyNecessary": "Yalnızca Zorunlular",
    "managePreferences": "Tercihleri Yönet"
  }
}
```

---

## 4. `packages/core/src/services/apiClient.ts` (İngilizce Endpoint Katmanı)

`packages/query` içindeki tüm TanStack Query hook'ları bu tekil istemci üzerinden konuşur:

```ts
export const apiEndpoints = {
  landingReleases: '/api/v1/landing/releases',
  landingFaqs: (locale: string) => `/api/v1/landing/faqs?locale=${locale}`,
  villageProfile: '/api/v1/village/profile',
  catalogSearch: (q: string) => `/api/v1/catalog/search?q=${encodeURIComponent(q)}`,
  currencyPacks: (type: string) => `/api/v1/catalog/currency-packs?type=${type}`,
  marketItems: '/api/v1/catalog/items',
  cart: '/api/v1/cart',
  cartItems: '/api/v1/cart/items',
  cartMerge: '/api/v1/cart/merge',
  checkoutInit: '/api/v1/checkout/initialize',
  checkoutConfirm: '/api/v1/checkout/confirm',
  orderDetail: (orderId: string) => `/api/v1/orders/${orderId}`,
  syncStatus: (orderId: string) => `/api/v1/sync/status/${orderId}`,
  depot: '/api/v1/depot',
  depotRefresh: '/api/v1/depot/refresh',
  depotSyncToGame: '/api/v1/depot/sync-to-game',
  automationFactories: '/api/v1/automation/factories',
  automationFactoryDetail: (factoryId: string) => `/api/v1/automation/factories/${factoryId}`,
  automationFactoryQueue: (factoryId: string) => `/api/v1/automation/factories/${factoryId}/queue`,
  automationFarming: '/api/v1/automation/farming',
  automationVehicles: (vehicleType: string) => `/api/v1/automation/vehicles/${vehicleType}`,
  referralsMe: '/api/v1/referrals/me',
  referralsRedeem: '/api/v1/referrals/redeem',
  socialFeed: '/api/v1/social/feed',
  legalDocuments: (locale: string) => `/api/v1/legal/documents?locale=${locale}`,
  cookiePreferences: '/api/v1/legal/cookie-preferences',
  authLogin: '/api/v1/auth/login',
  desktopPair: '/api/v1/desktop/pair',
  desktopSyncAck: '/api/v1/desktop/sync-ack',
} as const;
```
