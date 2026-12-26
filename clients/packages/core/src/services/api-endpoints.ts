/** English-only endpoint catalog (frontend-first). */
export const apiEndpoints = {
  landingReleases: '/api/v1/landing/releases',
  landingFaqs: (locale: string) => `/api/v1/landing/faqs?locale=${locale}`,

  villageProfile: '/api/v1/village/profile',
  catalogSearch: (q: string) => `/api/v1/catalog/search?q=${encodeURIComponent(q)}`,
  currencyPacks: (type: string) => `/api/v1/catalog/currency-packs?type=${type}`,
  marketItems: '/api/v1/catalog/items',

  cart: '/api/v1/cart',
  cartItems: '/api/v1/cart/items',
  cartItem: (itemId: string) => `/api/v1/cart/items/${itemId}`,
  cartMerge: '/api/v1/cart/merge',
  cartCoupon: '/api/v1/cart/coupon',

  checkoutInit: '/api/v1/checkout/initialize',
  checkoutConfirm: '/api/v1/checkout/confirm',

  orderDetail: (orderId: string) => `/api/v1/orders/${orderId}`,
  syncStatus: (orderId: string) => `/api/v1/sync/status/${orderId}`,
  syncTrigger: '/api/v1/sync/trigger',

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
  socialPosts: '/api/v1/social/posts',
  socialHelpFulfill: (requestId: string) => `/api/v1/social/help-requests/${requestId}/fulfill`,

  legalDocuments: (locale: string) => `/api/v1/legal/documents?locale=${locale}`,
  cookiePreferences: '/api/v1/legal/cookie-preferences',

  authLogin: '/api/v1/auth/login',
  desktopPair: '/api/v1/desktop/pair',
  desktopSyncAck: '/api/v1/desktop/sync-ack',
} as const

export type ApiEndpoint = typeof apiEndpoints
