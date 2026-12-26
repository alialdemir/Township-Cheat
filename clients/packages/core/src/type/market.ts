/** Domain types for Township Market (frontend-first, API contracts aligned with docs). */
export type Locale = 'tr'

export type OrderSyncStatus =
  | 'pending_payment'
  | 'in_depot'
  | 'syncing'
  | 'synced'
  | 'sync_failed'

export interface VillageProfile {
  userId: string // e.g. "TS-849201"
  villageName: string
  ownerName: string
  coopName: string
  level: number
  xp: number
  tcashBalance: number
  goldBalance: number
}

export type CatalogCategory = 'tcash' | 'gold' | 'barn' | 'expansion' | 'mining'

export interface CatalogItem {
  id: string
  sku: string
  category: CatalogCategory
  titleKey: string // i18n key
  bonusPercent?: number
  priceTry: number
  amount: number
  imageUrl: string
}

export interface CartItem {
  itemId: string
  catalogItem: CatalogItem
  quantity: number
}

export interface Order {
  orderId: string
  userId: string
  items: CartItem[]
  totalTry: number
  syncStatus: OrderSyncStatus
  createdAt: string
}

export interface DepotLedger {
  pendingGold: number
  pendingXp: number
  pendingItemsCount: number
  miningPartsCount: number
  mode: 'cloud' | 'local'
  lastCalculatedAt: string
}

export interface FactoryAutomation {
  factoryId: string
  nameKey: string
  buildingCount: number
  enabled: boolean
  speedMultiplier: 1 | 2 | 3
  selectedProductIds: string[]
  extraLines: number
  queueMode: 'sequential' | 'mixed'
}

export interface FarmingAutomation {
  enabled: boolean
  selectedCropIds: string[]
  autoReplant: boolean
  speedMultiplier: 1 | 2 | 3
}

export interface VehicleAutomation {
  vehicleType: 'train' | 'plane' | 'ship'
  enabled: boolean
  autoFill: boolean
  autoDispatch: boolean
  extraLines: number
  speedMultiplier: 1 | 2 | 3
}

export interface ReferralSummary {
  myUserId: string
  rewardTcash: number
  rewardGold: number
  totalInvited: number
}
