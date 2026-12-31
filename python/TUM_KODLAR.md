# Township Market — Tüm kaynak dosyalar

**File:** `apps/expo/app/_layout.tsx`

```tsx
import { Provider } from 'app/provider'
import { Stack } from 'expo-router'

export default () => (
  <Provider api={{ baseUrl: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000', clientId: 'township-market-mobile' }}>
    <Stack screenOptions={{ headerShown: false }} />
  </Provider>
)
```

**File:** `apps/expo/app/admin/categories.tsx`

```tsx
import { AdminCategoriesScreen } from 'app/features/admin/CategoriesScreen'

export default () => <AdminCategoriesScreen />
```

**File:** `apps/expo/app/admin/coupons.tsx`

```tsx
import { AdminCouponsScreen } from 'app/features/admin/CouponsScreen'

export default () => <AdminCouponsScreen />
```

**File:** `apps/expo/app/admin/products.tsx`

```tsx
import { AdminProductsScreen } from 'app/features/admin/ProductsScreen'

export default () => <AdminProductsScreen />
```

**File:** `apps/expo/app/admin/wiki.tsx`

```tsx
import { AdminWikiScreen } from 'app/features/admin/WikiScreen'

export default () => <AdminWikiScreen />
```

**File:** `apps/expo/app/automation/factories/[factoryCode].tsx`

```tsx
import { FactoriesScreen } from 'app/features/automation/FactoriesScreen'
import { useLocalSearchParams } from 'expo-router'

export default () => {
  const { factoryCode } = useLocalSearchParams<{ factoryCode: string }>()
  return <FactoriesScreen factoryCode={factoryCode} />
}
```

**File:** `apps/expo/app/automation/factories/index.tsx`

```tsx
import { FactoriesScreen } from 'app/features/automation/FactoriesScreen'

export default () => <FactoriesScreen />
```

**File:** `apps/expo/app/automation/farming.tsx`

```tsx
import { AutomationSettingsScreen } from 'app/features/automation/SettingsScreens'

export default () => <AutomationSettingsScreen section="farming" />
```

**File:** `apps/expo/app/automation/index.tsx`

```tsx
import { BarnScreen } from 'app/features/automation/BarnScreen'

export default () => <BarnScreen />
```

**File:** `apps/expo/app/automation/logistics.tsx`

```tsx
import { AutomationSettingsScreen } from 'app/features/automation/SettingsScreens'

export default () => <AutomationSettingsScreen section="logistics" />
```

**File:** `apps/expo/app/cart.tsx`

```tsx
import { CartScreen } from 'app/features/cart/CartScreen'

export default () => <CartScreen />
```

**File:** `apps/expo/app/checkout.tsx`

```tsx
import { CheckoutScreen } from 'app/features/checkout/CheckoutScreen'

export default () => <CheckoutScreen />
```

**File:** `apps/expo/app/coming-soon.tsx`

```tsx
import { ComingSoonScreen } from 'app/features/content/LandingScreen'

export default () => <ComingSoonScreen />
```

**File:** `apps/expo/app/community.tsx`

```tsx
import { CommunityScreen } from 'app/features/social/CommunityScreen'

export default () => <CommunityScreen />
```

**File:** `apps/expo/app/desktop-app/faq.tsx`

```tsx
import { InfoScreen } from 'app/features/content/InfoScreen'

export default () => <InfoScreen page="faq" />
```

**File:** `apps/expo/app/desktop-app/mobile-sync.tsx`

```tsx
import { InfoScreen } from 'app/features/content/InfoScreen'

export default () => <InfoScreen page="mobileSync" />
```

**File:** `apps/expo/app/green-cash-gold.tsx`

```tsx
import { CurrencyPacksScreen } from 'app/features/store/CurrencyPacksScreen'

export default () => <CurrencyPacksScreen />
```

**File:** `apps/expo/app/home.tsx`

```tsx
import { HomeScreen } from 'app/features/store/HomeScreen'

export default () => <HomeScreen />
```

**File:** `apps/expo/app/index.tsx`

```tsx
import { LandingScreen } from 'app/features/content/LandingScreen'

export default () => <LandingScreen />
```

**File:** `apps/expo/app/legal.tsx`

```tsx
import { SettingsScreen } from 'app/features/content/InfoScreen'

export default () => <SettingsScreen />
```

**File:** `apps/expo/app/login.tsx`

```tsx
import { LoginScreen } from 'app/features/auth/LoginScreen'

export default () => <LoginScreen />
```

**File:** `apps/expo/app/marketplace.tsx`

```tsx
import { CatalogSearchScreen } from 'app/features/store/CatalogSearchScreen'

export default () => <CatalogSearchScreen />
```

**File:** `apps/expo/app/orders/[orderNumber].tsx`

```tsx
import { OrderScreen } from 'app/features/checkout/OrderScreen'
import { useLocalSearchParams } from 'expo-router'

export default () => {
  const { orderNumber } = useLocalSearchParams<{ orderNumber: string }>()
  return <OrderScreen orderNumber={orderNumber} />
}
```

**File:** `apps/expo/app/refer-a-friend.tsx`

```tsx
import { ReferralScreen } from 'app/features/social/ReferralScreen'

export default () => <ReferralScreen />
```

**File:** `apps/expo/app/search.tsx`

```tsx
import { CatalogSearchScreen } from 'app/features/store/CatalogSearchScreen'
import { useLocalSearchParams } from 'expo-router'

export default () => {
  const { q: initialQuery, category } = useLocalSearchParams<{ q?: string; category?: string }>()
  return <CatalogSearchScreen variant="search" initialQuery={initialQuery} category={category} />
}
```

**File:** `apps/expo/app/wiki/[slug].tsx`

```tsx
import { WikiEntryScreen } from 'app/features/wiki/WikiScreen'
import { useLocalSearchParams } from 'expo-router'

export default () => {
  const { slug } = useLocalSearchParams<{ slug: string }>()
  return <WikiEntryScreen slug={slug} />
}
```

**File:** `apps/expo/app/wiki/index.tsx`

```tsx
import { WikiScreen } from 'app/features/wiki/WikiScreen'

export default () => <WikiScreen />
```

**File:** `apps/expo/package.json`

```json
{
  "name": "mobile",
  "version": "0.0.0",
  "private": true, "main": "expo-router/entry", "scripts": { "start": "expo start" },
  "dependencies": { "app": "*", "expo": "*", "expo-router": "*", "react": "^19", "react-native": "*" }
}
```

**File:** `apps/next/app/admin/categories/page.tsx`

```tsx
import { AdminCategoriesScreen } from 'app/features/admin/CategoriesScreen'

export const metadata = { title: 'Categories', alternates: { canonical: '/admin/categories' }, robots: { index: false } }

export default () => <AdminCategoriesScreen />
```

**File:** `apps/next/app/admin/coupons/page.tsx`

```tsx
import { AdminCouponsScreen } from 'app/features/admin/CouponsScreen'

export const metadata = { title: 'Coupons', alternates: { canonical: '/admin/coupons' }, robots: { index: false } }

export default () => <AdminCouponsScreen />
```

**File:** `apps/next/app/admin/products/page.tsx`

```tsx
import { AdminProductsScreen } from 'app/features/admin/ProductsScreen'

export const metadata = { title: 'Products', alternates: { canonical: '/admin/products' }, robots: { index: false } }

export default () => <AdminProductsScreen />
```

**File:** `apps/next/app/admin/wiki/page.tsx`

```tsx
import { AdminWikiScreen } from 'app/features/admin/WikiScreen'

export const metadata = { title: 'Wiki', alternates: { canonical: '/admin/wiki' }, robots: { index: false } }

export default () => <AdminWikiScreen />
```

**File:** `apps/next/app/automation/factories/[factoryCode]/page.tsx`

```tsx
import { FactoriesScreen } from 'app/features/automation/FactoriesScreen'

export const metadata = { title: 'Automation', robots: { index: false } }

export default async function Page({ params }: { params: Promise<{ factoryCode: string }> }) {
  const { factoryCode } = await params
  return <FactoriesScreen factoryCode={factoryCode} />
}
```

**File:** `apps/next/app/automation/factories/page.tsx`

```tsx
import { FactoriesScreen } from 'app/features/automation/FactoriesScreen'

export const metadata = { title: 'Factories', alternates: { canonical: '/automation/factories' }, robots: { index: false } }

export default () => <FactoriesScreen />
```

**File:** `apps/next/app/automation/farming/page.tsx`

```tsx
import { AutomationSettingsScreen } from 'app/features/automation/SettingsScreens'

export const metadata = { title: 'Farming', alternates: { canonical: '/automation/farming' }, robots: { index: false } }

export default () => <AutomationSettingsScreen section="farming" />
```

**File:** `apps/next/app/automation/logistics/page.tsx`

```tsx
import { AutomationSettingsScreen } from 'app/features/automation/SettingsScreens'

export const metadata = { title: 'Logistics', alternates: { canonical: '/automation/logistics' }, robots: { index: false } }

export default () => <AutomationSettingsScreen section="logistics" />
```

**File:** `apps/next/app/automation/page.tsx`

```tsx
import { BarnScreen } from 'app/features/automation/BarnScreen'

export const metadata = { title: 'Automation', alternates: { canonical: '/automation' }, robots: { index: false } }

export default () => <BarnScreen />
```

**File:** `apps/next/app/cart/page.tsx`

```tsx
import { CartScreen } from 'app/features/cart/CartScreen'

export const metadata = { title: 'Cart', alternates: { canonical: '/cart' }, robots: { index: false } }

export default () => <CartScreen />
```

**File:** `apps/next/app/checkout/page.tsx`

```tsx
import { CheckoutScreen } from 'app/features/checkout/CheckoutScreen'

export const metadata = { title: 'Checkout', alternates: { canonical: '/checkout' }, robots: { index: false } }

export default () => <CheckoutScreen />
```

**File:** `apps/next/app/coming-soon/page.tsx`

```tsx
import { ComingSoonScreen } from 'app/features/content/LandingScreen'

export const metadata = { title: 'Coming Soon', alternates: { canonical: '/coming-soon' } }

export default () => <ComingSoonScreen />
```

**File:** `apps/next/app/community/page.tsx`

```tsx
import { CommunityScreen } from 'app/features/social/CommunityScreen'

export const metadata = { title: 'Community', alternates: { canonical: '/community' } }

export default () => <CommunityScreen />
```

**File:** `apps/next/app/desktop-app/faq/page.tsx`

```tsx
import { InfoScreen } from 'app/features/content/InfoScreen'

export const metadata = { title: 'Faq', alternates: { canonical: '/desktop-app/faq' } }

export default () => <InfoScreen page="faq" />
```

**File:** `apps/next/app/desktop-app/mobile-sync/page.tsx`

```tsx
import { InfoScreen } from 'app/features/content/InfoScreen'

export const metadata = { title: 'Mobile Sync', alternates: { canonical: '/desktop-app/mobile-sync' } }

export default () => <InfoScreen page="mobileSync" />
```

**File:** `apps/next/app/green-cash-gold/page.tsx`

```tsx
import { CurrencyPacksScreen } from 'app/features/store/CurrencyPacksScreen'

export const metadata = { title: 'Green Cash Gold', alternates: { canonical: '/green-cash-gold' } }

export default () => <CurrencyPacksScreen />
```

**File:** `apps/next/app/home/page.tsx`

```tsx
import { HomeScreen } from 'app/features/store/HomeScreen'

export const metadata = { title: 'Home', alternates: { canonical: '/home' } }

export default () => <HomeScreen />
```

**File:** `apps/next/app/layout.tsx`

```tsx
import { Providers } from './providers'

export const metadata = {
  title: { default: 'Township Market', template: '%s | Township Market' },
  description: 'Township T-Cash, coins and item delivery.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
}

export default ({ children }: { children: React.ReactNode }) => (
  <html lang="en">
    <body style={{ margin: 0 }}>
      <Providers>{children}</Providers>
    </body>
  </html>
)
```

**File:** `apps/next/app/legal/page.tsx`

```tsx
import { SettingsScreen } from 'app/features/content/InfoScreen'

export const metadata = { title: 'Legal', alternates: { canonical: '/legal' } }

export default () => <SettingsScreen />
```

**File:** `apps/next/app/login/page.tsx`

```tsx
import { LoginScreen } from 'app/features/auth/LoginScreen'

export const metadata = { title: 'Login', alternates: { canonical: '/login' }, robots: { index: false } }

export default () => <LoginScreen />
```

**File:** `apps/next/app/marketplace/page.tsx`

```tsx
import { CatalogSearchScreen } from 'app/features/store/CatalogSearchScreen'

export const metadata = { title: 'Marketplace', alternates: { canonical: '/marketplace' } }

export default () => <CatalogSearchScreen />
```

**File:** `apps/next/app/orders/[orderNumber]/page.tsx`

```tsx
import { OrderScreen } from 'app/features/checkout/OrderScreen'

export const metadata = { title: 'Orders', robots: { index: false } }

export default async function Page({ params }: { params: Promise<{ orderNumber: string }> }) {
  const { orderNumber } = await params
  return <OrderScreen orderNumber={orderNumber} />
}
```

**File:** `apps/next/app/page.tsx`

```tsx
import { LandingScreen } from 'app/features/content/LandingScreen'

export const metadata = { title: 'Township Market', alternates: { canonical: '/' } }

export default () => <LandingScreen />
```

**File:** `apps/next/app/providers.tsx`

```tsx
'use client'
import { Provider } from 'app/provider'

export const Providers = ({ children }: { children: React.ReactNode }) => (
  <Provider api={{ baseUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000', clientId: 'township-market-web' }}>
    {children}
  </Provider>
)
```

**File:** `apps/next/app/refer-a-friend/page.tsx`

```tsx
import { ReferralScreen } from 'app/features/social/ReferralScreen'

export const metadata = { title: 'Refer A Friend', alternates: { canonical: '/refer-a-friend' } }

export default () => <ReferralScreen />
```

**File:** `apps/next/app/search/page.tsx`

```tsx
import { CatalogSearchScreen } from 'app/features/store/CatalogSearchScreen'

export const metadata = { title: 'Search', alternates: { canonical: '/search' } }

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const { q: initialQuery, category } = await searchParams
  return <CatalogSearchScreen variant="search" initialQuery={initialQuery} category={category} />
}
```

**File:** `apps/next/app/wiki/[slug]/page.tsx`

```tsx
import { WikiEntryScreen } from 'app/features/wiki/WikiScreen'

export const metadata = { title: 'Wiki' }

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return <WikiEntryScreen slug={slug} />
}
```

**File:** `apps/next/app/wiki/page.tsx`

```tsx
import { WikiScreen } from 'app/features/wiki/WikiScreen'

export const metadata = { title: 'Wiki', alternates: { canonical: '/wiki' } }

export default () => <WikiScreen />
```

**File:** `apps/next/next.config.js`

```js
module.exports = {
  transpilePackages: ['app', '@my/ui', '@my/core', '@my/query', '@my/config', 'tamagui', 'react-native-web', 'react-native-svg'],
  turbopack: {
    resolveAlias: { 'react-native': 'react-native-web' },
    resolveExtensions: ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.jsx', '.js', '.mjs', '.json'],
  },
  env: { TAMAGUI_TARGET: 'web' },
  redirects: async () => [
    { source: '/tcash-coins', destination: '/green-cash-gold', permanent: false },
    { source: '/automation-barn', destination: '/automation', permanent: false },
    { source: '/automation-barn-sync', destination: '/automation', permanent: false },
    { source: '/automation-factories', destination: '/automation/factories', permanent: false },
    { source: '/automation-factories-table', destination: '/automation/factories', permanent: false },
    { source: '/automation-factory-detail', destination: '/automation/factories', permanent: false },
    { source: '/automation-farming', destination: '/automation/farming', permanent: false },
    { source: '/automation-logistics', destination: '/automation/logistics', permanent: false },
    { source: '/referral', destination: '/refer-a-friend', permanent: false },
    { source: '/order-success', destination: '/home', permanent: false },
    { source: '/mini-cart', destination: '/cart', permanent: false },
    { source: '/cookie-consent', destination: '/legal', permanent: false },
    { source: '/download', destination: '/', permanent: false },
    { source: '/settings', destination: '/legal', permanent: false },
    { source: '/desktop-app', destination: '/', permanent: false },
    { source: '/desktop-app-faq', destination: '/desktop-app/faq', permanent: false },
    { source: '/desktop-app-mobile-sync', destination: '/desktop-app/mobile-sync', permanent: false },
  ],
}
```

**File:** `apps/next/package.json`

```json
{
  "name": "web",
  "version": "0.0.0",
  "private": true, "scripts": { "dev": "next dev", "build": "next build" },
  "dependencies": { "app": "*", "next": "^16", "react": "^19", "react-dom": "^19", "react-native-web": "*", "react-native-svg": "*" }
}
```

**File:** `package.json`

```json
{
  "name": "township-market",
  "private": true,
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "scripts": {
    "typecheck": "tsc -p tsconfig.json --noEmit && tsc -p tsconfig.native.json --noEmit"
  },
  "devDependencies": {
    "typescript": "^5.9.0",
    "@types/react": "^19.0.0"
  },
  "overrides": {
    "@tamagui/core": "3.3.3",
    "@tamagui/helpers-icon": "3.3.3"
  }
}
```

**File:** `packages/app/features/admin/CategoriesScreen.tsx`

```tsx
'use client'
import type { CategoryInput } from '@my/core'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Gate, useTx } from '../shared'

const Content = () => {
  const { t } = useTranslation()
  const tx = useTx()
  const [search, setSearch] = useState('')
  const list = Query.useAdminCategoriesQuery(search, true)
  const create = Query.useCreateCategoryMutation()
  const toggle = Query.useToggleCategoryMutation()
  const methods = useForm({ defaultValues: { name: '', slug: '', sortOrder: '1', icon: 'cash' } })
  const submit = methods.handleSubmit((v) => {
    const body: CategoryInput = { ...v, sortOrder: Number(v.sortOrder), parentId: null, isPublished: true }
    create.mutate(body, { onSuccess: () => methods.reset() })
  })
  const required = { required: 'validation.required' }
  return (
    <>
      <Core.Panel>
        <Core.LeFormProvider methods={methods}>
          <Core.LeTextInput name="name" label={t('adminCategoriesPage.form.nameLabel')} rules={required} />
          <Core.LeTextInput name="slug" label={t('adminCategoriesPage.form.slugLabel')} rules={{ ...required, pattern: { value: /^[a-z0-9]+(-[a-z0-9]+)*$/, message: 'validation.slug' } }} />
          <Core.LeTextInput name="sortOrder" numeric label={t('admin.sortOrder')} rules={{ pattern: { value: /^\d+$/, message: 'validation.number' } }} />
          <Core.ActionButton label={t('adminCategoriesPage.form.submit')} loading={create.isPending} onPress={() => void submit()} />
        </Core.LeFormProvider>
      </Core.Panel>
      <Core.SearchInput value={search} onChangeText={setSearch} />
      <Core.QueryState query={list} isEmpty={!list.data?.length}>
        {list.data?.map((c) => (
          <Core.Panel key={c.id}>
            <Core.SwitchRow label={`${tx(c.name)} (/${c.slug})`} checked={!!c.isPublished} disabled={toggle.isPending} onChange={() => toggle.mutate(c.id)} />
          </Core.Panel>
        ))}
      </Core.QueryState>
    </>
  )
}

export const AdminCategoriesScreen = () => {
  const { t } = useTranslation()
  return (
    <Core.AppLayout variant="admin">
      <Core.Title sub={t('adminCategoriesPage.subtitle')}>{t('adminCategoriesPage.title')}</Core.Title>
      <Gate admin><Content /></Gate>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/admin/CouponsScreen.tsx`

```tsx
'use client'
import type { CouponAction } from '@my/core'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Gate } from '../shared'

const ACTIONS: CouponAction[] = ['activate', 'pause', 'renew']

const Content = () => {
  const { t } = useTranslation()
  const [search, setSearch] = useState('')
  const list = Query.useAdminCouponsQuery(search, true)
  const create = Query.useCreateCouponMutation()
  const status = Query.useCouponStatusMutation()
  const methods = useForm({ defaultValues: { code: '', discountValue: '10', minCartTry: '0', usageLimit: '100', startDate: '', expiryDate: '' } })
  const submit = methods.handleSubmit((v) =>
    create.mutate({
      code: v.code.trim().toUpperCase(), discountType: 'percent', discountValue: Number(v.discountValue),
      categoryScope: 'Tüm Mağaza', minCartTry: Number(v.minCartTry), usageLimit: Number(v.usageLimit),
      startDate: new Date(v.startDate).toISOString(), expiryDate: new Date(v.expiryDate).toISOString(),
    }, { onSuccess: () => methods.reset() }))
  const required = { required: 'validation.required' }
  const int = { pattern: { value: /^\d+$/, message: 'validation.number' } }
  const date = { validate: (v: string) => !Number.isNaN(Date.parse(v)) || 'validation.date' }
  return (
    <>
      <Core.Panel>
        <Core.LeFormProvider methods={methods}>
          <Core.LeTextInput name="code" label={t('adminCouponsPage.form.codeLabel')} rules={required} />
          <Core.LeTextInput name="discountValue" numeric label={t('adminCouponsPage.form.discountLabel')}
            rules={{ validate: (v) => (Number(v) > 0 && Number(v) <= 100) || 'validation.percent' }} />
          <Core.LeTextInput name="minCartTry" numeric label={t('admin.minCart')} rules={int} />
          <Core.LeTextInput name="usageLimit" numeric label={t('admin.usageLimit')} rules={int} />
          <Core.LeTextInput name="startDate" label={t('admin.startDate')} placeholder="2027-01-01" rules={date} />
          <Core.LeTextInput name="expiryDate" label={t('admin.expiryDate')} placeholder="2027-01-15T23:59:59" rules={date} />
          <Core.ActionButton label={t('adminCouponsPage.form.submit')} loading={create.isPending} onPress={() => void submit()} />
        </Core.LeFormProvider>
      </Core.Panel>
      <Core.SearchInput value={search} onChangeText={setSearch} />
      <Core.QueryState query={list} isEmpty={!list.data?.length}>
        {list.data?.map((c) => (
          <Core.Panel key={c.id}>
            <Core.Text fontWeight="700">{c.code} · -{c.discountValue}% · {t(`admin.status.${c.status}`)} · {c.usedCount}/{c.usageLimit}</Core.Text>
            <Core.XStack gap="2">
              {ACTIONS.map((action) => (
                <Core.ActionButton key={action} variant="outline" label={t(`admin.action.${action}`)} disabled={status.isPending}
                  onPress={() => status.mutate({ id: c.id, action })} />
              ))}
            </Core.XStack>
          </Core.Panel>
        ))}
      </Core.QueryState>
    </>
  )
}

export const AdminCouponsScreen = () => {
  const { t } = useTranslation()
  return (
    <Core.AppLayout variant="admin">
      <Core.Title sub={t('adminCouponsPage.subtitle')}>{t('adminCouponsPage.title')}</Core.Title>
      <Gate admin><Content /></Gate>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/admin/ProductsScreen.tsx`

```tsx
'use client'
import { formatTry, type ProductInput } from '@my/core'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Gate, useTx } from '../shared'

const EMPTY = { name: '', categoryId: '', priceTry: '', stock: '0', imageUrl: '', deliveryMethod: '', bundle: '' }

// "T-Cash:1000, Altın:30000" -> bundleItems
const parseBundle = (text: string) =>
  text.split(',').map((part) => part.trim()).filter(Boolean).map((part) => {
    const [itemType = '', quantity = ''] = part.split(':')
    return { itemType: itemType.trim(), quantity: Number(quantity) }
  })

const Content = () => {
  const { t } = useTranslation()
  const tx = useTx()
  const list = Query.useAdminProductsQuery(true)
  const categories = Query.useAdminCategoriesQuery('', true)
  const create = Query.useCreateProductMutation()
  const update = Query.useUpdateProductMutation()
  const bulk = Query.useBulkProductsMutation()
  const [editing, setEditing] = useState<string | null>(null)
  const methods = useForm({ defaultValues: EMPTY })
  const bulkForm = useForm({ defaultValues: { json: '' } })
  const done = () => { setEditing(null); methods.reset(EMPTY) }

  const submit = methods.handleSubmit(({ bundle, priceTry, stock, ...v }) => {
    const bundleItems = parseBundle(bundle)
    const body: ProductInput = { ...v, priceTry: Number(priceTry), stock: Number(stock), bundleItems, productType: bundleItems.length ? 'bundle' : 'single' }
    if (editing) update.mutate({ id: editing, body }, { onSuccess: done })
    else create.mutate(body, { onSuccess: done })
  })
  const importBulk = bulkForm.handleSubmit(({ json }) => {
    bulk.mutate((JSON.parse(json) as { products: ProductInput[] }).products, { onSuccess: () => bulkForm.reset() })
  })
  const required = { required: 'validation.required' }
  const number = { ...required, pattern: { value: /^\d+(\.\d{1,2})?$/, message: 'validation.number' } }

  return (
    <>
      <Core.Panel>
        <Core.LeFormProvider methods={methods}>
          <Core.LeTextInput name="name" label={t('adminProductsPage.form.titleLabel')} rules={required} />
          <Core.Chips value={methods.watch('categoryId')} onChange={(id) => methods.setValue('categoryId', id)}
            options={(categories.data ?? []).map((c) => ({ value: c.id, label: tx(c.name) }))} />
          <Core.LeTextInput name="categoryId" label={t('admin.categoryId')} rules={required} />
          <Core.LeTextInput name="priceTry" numeric label={t('admin.priceTry')} rules={number} />
          <Core.LeTextInput name="stock" numeric label={t('admin.stock')} rules={number} />
          <Core.LeTextInput name="deliveryMethod" label={t('admin.deliveryMethod')} rules={required} />
          <Core.LeTextInput name="imageUrl" label={t('admin.imageUrl')} rules={required} />
          <Core.LeTextInput name="bundle" label={t('admin.bundle')} placeholder="T-Cash:1000, Altın:30000"
            rules={{ validate: (v) => parseBundle(String(v)).every((b) => b.itemType && b.quantity > 0) || 'validation.bundle' }} />
          <Core.ActionButton label={t(editing ? 'settingsPage.actions.save' : 'adminProductsPage.form.submit')} loading={create.isPending || update.isPending} onPress={() => void submit()} />
          {editing ? <Core.ActionButton variant="outline" label={t('actionSheet.cancel')} onPress={done} /> : null}
        </Core.LeFormProvider>
      </Core.Panel>
      <Core.Panel>
        <Core.LeFormProvider methods={bulkForm}>
          <Core.LeTextInput name="json" multiline label={t('admin.bulkJson')} rules={{
            validate: (v) => { try { return Array.isArray(JSON.parse(String(v)).products) || 'validation.json' } catch { return 'validation.json' } },
          }} />
          <Core.ActionButton variant="outline" label={t('admin.import')} loading={bulk.isPending} onPress={() => void importBulk()} />
        </Core.LeFormProvider>
        {bulk.data ? <Core.Text>{t('admin.bulkResult', { inserted: bulk.data.insertedCount, failed: bulk.data.failedCount })}</Core.Text> : null}
      </Core.Panel>
      <Core.QueryState query={list} isEmpty={!list.data?.length}>
        {list.data?.map((p) => (
          <Core.Panel key={p.id}>
            <Core.Text fontWeight="700">{tx(p.name)} · {formatTry(p.priceTry)} · {p.stock}</Core.Text>
            <Core.ActionButton variant="outline" label={t('admin.edit')} onPress={() => {
              setEditing(p.id)
              methods.reset({
                name: p.name, categoryId: p.categoryId ?? '', priceTry: String(p.priceTry), stock: String(p.stock ?? 0),
                imageUrl: p.imageUrl, deliveryMethod: p.deliveryMethod ?? '',
                bundle: (p.bundleItems ?? []).map((b) => `${b.itemType ?? b.itemCode}:${b.quantity}`).join(', '),
              })
            }} />
          </Core.Panel>
        ))}
      </Core.QueryState>
    </>
  )
}

export const AdminProductsScreen = () => {
  const { t } = useTranslation()
  return (
    <Core.AppLayout variant="admin">
      <Core.Title sub={t('adminProductsPage.subtitle')}>{t('adminProductsPage.title')}</Core.Title>
      <Gate admin><Content /></Gate>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/admin/WikiScreen.tsx`

```tsx
'use client'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Gate } from '../shared'

const required = { required: 'validation.required' }

const MenuForm = () => {
  const { t } = useTranslation()
  const menus = Query.useAdminWikiMenusQuery(true)
  const save = Query.useSaveWikiMenuMutation()
  const methods = useForm({ defaultValues: { slug: '', titleEn: '', titleTr: '', parentId: '' } })
  const submit = methods.handleSubmit((v) =>
    save.mutate({
      body: {
        slug: v.slug, icon: 'icon-townlevel', sortOrder: 1, isPublished: true, defaultLocale: 'en', parentId: v.parentId || null,
        translations: { en: { title: v.titleEn }, ...(v.titleTr ? { tr: { title: v.titleTr } } : {}) },
      },
    }, { onSuccess: () => methods.reset() }))
  return (
    <Core.Panel>
      <Core.LeFormProvider methods={methods}>
        <Core.LeTextInput name="slug" label={t('adminWikiPage.form.slugLabel')} rules={required} />
        <Core.LeTextInput name="titleEn" label={`${t('adminWikiMenusPage.form.labelInput')} (EN)`} rules={required} />
        <Core.LeTextInput name="titleTr" label={`${t('adminWikiMenusPage.form.labelInput')} (TR)`} />
        <Core.LeTextInput name="parentId" label={t('admin.parentId')} />
        <Core.ActionButton label={t('adminWikiMenusPage.form.submit')} loading={save.isPending} onPress={() => void submit()} />
      </Core.LeFormProvider>
      <Core.QueryState query={menus} isEmpty={!menus.data?.length}>
        {menus.data?.map((m) => <Core.Text key={m.slug}>{m.title ?? m.slug} · {m.id}</Core.Text>)}
      </Core.QueryState>
    </Core.Panel>
  )
}

const EntryForm = () => {
  const { t } = useTranslation()
  const entries = Query.useAdminWikiEntriesQuery(true)
  const save = Query.useSaveWikiEntryMutation()
  const [lang, setLang] = useState<'en' | 'tr'>('en')
  const methods = useForm({ defaultValues: { menuSlug: '', slug: '', titleEn: '', bodyEn: '', titleTr: '', bodyTr: '' } })
  const submit = methods.handleSubmit((v) =>
    save.mutate({
      body: {
        menuSlug: v.menuSlug, slug: v.slug, levelRequired: 1, isPublished: true, defaultLocale: 'en',
        translations: {
          en: { title: v.titleEn, contentMarkdown: v.bodyEn },
          ...(v.titleTr && v.bodyTr ? { tr: { title: v.titleTr, contentMarkdown: v.bodyTr } } : {}),
        },
      },
    }, { onSuccess: () => methods.reset() }),
    () => setLang('en'))
  const suffix = lang === 'en' ? 'En' : 'Tr'
  return (
    <Core.Panel>
      <Core.LeFormProvider methods={methods}>
        <Core.LeTextInput name="menuSlug" label={t('admin.menuSlug')} rules={required} />
        <Core.LeTextInput name="slug" label={t('adminWikiPage.form.slugLabel')} rules={required} />
        <Core.Chips value={lang} onChange={setLang} options={[{ value: 'en', label: t('adminWikiPage.langs.en') }, { value: 'tr', label: t('adminWikiPage.langs.tr') }]} />
        <Core.LeTextInput key={`title${suffix}`} name={`title${suffix}`} label={t('adminWikiPage.form.titleLabel')} rules={lang === 'en' ? required : undefined} />
        <Core.LeTextInput key={`body${suffix}`} name={`body${suffix}`} multiline label={t('adminWikiPage.form.markdownLabel')} rules={lang === 'en' ? required : undefined} />
        <Core.ActionButton label={t('adminWikiPage.form.submit')} loading={save.isPending} onPress={() => void submit()} />
      </Core.LeFormProvider>
      <Core.QueryState query={entries} isEmpty={!entries.data?.length}>
        {entries.data?.map((e) => <Core.Text key={e.id}>{e.menuSlug} / {e.slug}</Core.Text>)}
      </Core.QueryState>
    </Core.Panel>
  )
}

export const AdminWikiScreen = () => {
  const { t } = useTranslation()
  return (
    <Core.AppLayout variant="admin">
      <Core.Title sub={t('adminWikiPage.subtitle')}>{t('adminWikiPage.title')}</Core.Title>
      <Gate admin><MenuForm /><EntryForm /></Gate>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/auth/LoginScreen.tsx`

```tsx
'use client'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

export const LoginScreen = () => {
  const { t } = useTranslation()
  const nav = Core.useNavigate()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const login = Query.useLoginMutation()
  const register = Query.useRegisterMutation()
  const methods = useForm({ defaultValues: { username: '', email: '', villageId: '', password: '' } })
  const isRegister = mode === 'register'
  const busy = login.isPending || register.isPending

  const submit = methods.handleSubmit(({ villageId, password, username, email }) => {
    if (isRegister) register.mutate({ username, email, villageId, password }, { onSuccess: () => setMode('login') })
    else login.mutate({ villageId, password }, { onSuccess: () => nav.replace('/home') })
  })
  const required = { required: 'validation.required' }

  return (
    <Core.AppLayout variant="auth">
      <Core.Title sub={t('loginPage.subtitle')}>{t('loginPage.title')}</Core.Title>
      <Core.Chips value={mode} onChange={setMode} options={[{ value: 'login', label: t('auth.signIn') }, { value: 'register', label: t('auth.register') }]} />
      <Core.Panel>
        <Core.LeFormProvider methods={methods}>
          {isRegister ? <Core.LeTextInput name="username" label={t('auth.username')} rules={required} /> : null}
          {isRegister ? <Core.LeTextInput name="email" label={t('checkout.buyer.email')} rules={{ ...required, pattern: { value: /^\S+@\S+\.\S+$/, message: 'validation.email' } }} /> : null}
          <Core.LeTextInput name="villageId" label={t('auth.villageId')} placeholder="TM-88421" rules={required} />
          <Core.LeTextInput name="password" label={t('loginPage.form.passwordLabel')} secureTextEntry
            rules={{ ...required, minLength: { value: 8, message: 'validation.passwordMin' } }} onSubmitEditing={() => void submit()} />
        </Core.LeFormProvider>
        <Core.ActionButton label={t(isRegister ? 'auth.register' : 'loginPage.form.submit')} loading={busy} onPress={() => void submit()} />
        <Core.LeLink href="/home"><Core.Text color="green10">{t('comingSoonPage.actions.backHome')}</Core.Text></Core.LeLink>
      </Core.Panel>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/automation/BarnScreen.tsx`

```tsx
'use client'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Gate, useTx } from '../shared'

const Barn = () => {
  const { t } = useTranslation()
  const tx = useTx()
  const barn = Query.useBarnQuery(true)
  const desktop = Query.useDesktopBootstrapQuery(true)
  const sync = Query.useSyncBarnMutation()
  const [selected, setSelected] = useState<string[]>([])
  const [confirming, setConfirming] = useState(false)
  const toggle = (code: string) => setSelected((list) => (list.includes(code) ? list.filter((c) => c !== code) : [...list, code]))
  // Aynı itemCode farklı siparişlerden gelebilir; aktarım itemCode bazlıdır.
  const totals = new Map<string, { name: string; quantity: number }>()
  barn.data?.pendingItems.forEach((i) =>
    totals.set(i.itemCode, { name: i.itemName, quantity: (totals.get(i.itemCode)?.quantity ?? 0) + i.quantity }))

  return (
    <Core.QueryState query={barn} isEmpty={!totals.size}>
      {desktop.data ? <Core.Text>{t('automation.license', { state: desktop.data.automationLicense.isActive ? '✓' : '✗', version: desktop.data.clientVersionRequired })}</Core.Text> : null}
      {[...totals].map(([code, item]) => (
        <Core.SwitchRow key={code} label={`${tx(item.name)} × ${item.quantity}`} checked={selected.includes(code)} onChange={() => toggle(code)} />
      ))}
      <Core.Text color="color10">{t('orderSuccessPage.warning.message')}</Core.Text>
      {confirming ? (
        <Core.ConfirmBox
          message={t('automation.transferDialog.title', { count: selected.length })}
          loading={sync.isPending}
          onCancel={() => setConfirming(false)}
          onConfirm={() => sync.mutate({ villageId: barn.data!.villageId, itemCodes: selected }, { onSuccess: () => { setSelected([]); setConfirming(false) } })}
        />
      ) : (
        <Core.ActionButton label={t('automationBarnPage.actions.transferToTown')} disabled={!selected.length} onPress={() => setConfirming(true)} />
      )}
    </Core.QueryState>
  )
}

export const BarnScreen = () => (
  <Core.AppLayout variant="automation">
    <Gate><Barn /></Gate>
  </Core.AppLayout>
)
```

**File:** `packages/app/features/automation/FactoriesScreen.tsx`

```tsx
'use client'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Gate, useTx } from '../shared'

const List = () => {
  const tx = useTx()
  const { t } = useTranslation()
  const factories = Query.useFactoriesQuery(true)
  return (
    <Core.QueryState query={factories} isEmpty={!factories.data?.length}>
      {factories.data?.map((factory) => (
        <Core.Panel key={factory.factoryCode}>
          <Core.Text fontWeight="700">{tx(factory.factoryName)}</Core.Text>
          <Core.LeLink href={`/automation/factories/${factory.factoryCode}`}>
            <Core.ActionButton variant="outline" label={t('automation.factoryCard.detailQueue')} />
          </Core.LeLink>
        </Core.Panel>
      ))}
    </Core.QueryState>
  )
}

const Detail = ({ code }: { code: string }) => {
  const { t } = useTranslation()
  const tx = useTx()
  const factory = Query.useFactoryQuery(code, true)
  const queue = Query.useQueueMutation(code)
  const collect = Query.useCollectMutation(code)
  const methods = useForm({ defaultValues: { itemCode: '' } })
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  // Sayaç sunucu saatine göre yürür; cihaz saati farkı etkilemez.
  const offset = factory.data ? Date.parse(factory.data.serverNow) - factory.dataUpdatedAt : 0
  const remaining = (endsAt: string) => Math.max(0, Math.floor((Date.parse(endsAt) - now - offset) / 1000))
  const items = factory.data?.productionQueue ?? []
  const submit = methods.handleSubmit(({ itemCode }) => queue.mutate({ itemCode: itemCode.trim(), quantity: 1 }, { onSuccess: () => methods.reset() }))

  return (
    <Core.QueryState query={factory}>
      <Core.Title>{tx(factory.data?.factoryName)}</Core.Title>
      {items.map((item) => (
        <Core.Panel key={item.queueItemId}>
          <Core.Text>{tx(item.itemName)} · {remaining(item.endsAt) ? `${remaining(item.endsAt)} s` : t('desktopSetupPage.states.ready')}</Core.Text>
        </Core.Panel>
      ))}
      <Core.ActionButton label={t('automation.collect')} loading={collect.isPending} disabled={!items.some((i) => !remaining(i.endsAt))} onPress={() => collect.mutate()} />
      <Core.Panel>
        <Core.LeFormProvider methods={methods}>
          <Core.LeTextInput name="itemCode" label={t('automation.itemCode')} placeholder="sugar" rules={{ required: 'validation.required' }} />
          <Core.ActionButton label={t('automation.addToQueue')} loading={queue.isPending} onPress={() => void submit()} />
        </Core.LeFormProvider>
      </Core.Panel>
    </Core.QueryState>
  )
}

export const FactoriesScreen = ({ factoryCode }: { factoryCode?: string }) => (
  <Core.AppLayout variant="automation">
    <Gate>{factoryCode ? <Detail code={factoryCode} /> : <List />}</Gate>
  </Core.AppLayout>
)
```

**File:** `packages/app/features/automation/SettingsScreens.tsx`

```tsx
'use client'
import type { FarmingSettings, LogisticsSettings } from '@my/core'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Gate } from '../shared'

// Sözleşmede farming/logistics için GET ucu yok: form mevcut sunucu ayarını gösteremez.
const Farming = () => {
  const { t } = useTranslation()
  const save = Query.useFarmingMutation()
  const [state, setState] = useState<FarmingSettings>({ autoPlant: false, autoHarvest: false, priorityCrop: 'wheat' })
  return (
    <Core.Panel>
      <Core.Text color="color10">{t('automation.noReadback')}</Core.Text>
      {(['autoPlant', 'autoHarvest'] as const).map((key) => (
        <Core.SwitchRow key={key} label={t(`automation.${key}`)} checked={state[key]} onChange={(v) => setState({ ...state, [key]: v })} />
      ))}
      <Core.Chips value={state.priorityCrop} onChange={(priorityCrop) => setState({ ...state, priorityCrop })}
        options={['wheat', 'corn', 'carrot', 'cotton'].map((value) => ({ value, label: t(`automation.crops.${value}`) }))} />
      <Core.ActionButton label={t('settingsPage.actions.save')} loading={save.isPending} onPress={() => save.mutate(state)} />
    </Core.Panel>
  )
}

const Logistics = () => {
  const { t } = useTranslation()
  const save = Query.useLogisticsMutation()
  const [state, setState] = useState<LogisticsSettings>({ autoFillTrains: false, autoFillPlane: false, autoSendShips: false })
  return (
    <Core.Panel>
      <Core.Text color="color10">{t('automation.noReadback')}</Core.Text>
      {(['autoFillTrains', 'autoFillPlane', 'autoSendShips'] as const).map((key) => (
        <Core.SwitchRow key={key} label={t(`automation.${key}`)} checked={state[key]} onChange={(v) => setState({ ...state, [key]: v })} />
      ))}
      <Core.ActionButton label={t('settingsPage.actions.save')} loading={save.isPending} onPress={() => save.mutate(state)} />
    </Core.Panel>
  )
}

export const AutomationSettingsScreen = ({ section }: { section: 'farming' | 'logistics' }) => (
  <Core.AppLayout variant="automation">
    <Gate>{section === 'farming' ? <Farming /> : <Logistics />}</Gate>
  </Core.AppLayout>
)
```

**File:** `packages/app/features/cart/CartScreen.tsx`

```tsx
'use client'
import { formatTry } from '@my/core'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Gate, useTx } from '../shared'

const CartContent = () => {
  const { t } = useTranslation()
  const tx = useTx()
  const cart = Query.useCartQuery()
  const update = Query.useUpdateCartMutation()
  const remove = Query.useRemoveCartMutation()
  const coupon = Query.useApplyCouponMutation()
  const methods = useForm({ defaultValues: { couponCode: '' } })
  const busy = update.isPending || remove.isPending || coupon.isPending
  const apply = methods.handleSubmit(({ couponCode }) =>
    coupon.mutate({ couponCode: couponCode.trim().toUpperCase() }, { onSuccess: () => methods.reset() }))
  const data = cart.data

  return (
    <Core.QueryState query={cart}>
      {!data?.items.length ? (
        <Core.Panel>
          <Core.Text fontWeight="700">{t('cartPage.empty.title')}</Core.Text>
          <Core.Text>{t('cartPage.empty.description')}</Core.Text>
          <Core.LeLink href="/marketplace"><Core.ActionButton label={t('cartPage.empty.browseCta')} /></Core.LeLink>
        </Core.Panel>
      ) : (
        <>
          {data.items.map((item) => (
            <Core.Panel key={item.productId}>
              <Core.XStack justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="3">
                <Core.YStack>
                  <Core.Text fontWeight="700">{tx(item.productName)}</Core.Text>
                  <Core.Text color="green10">{formatTry(item.unitPriceTry * item.quantity)}</Core.Text>
                </Core.YStack>
                <Core.XStack gap="2">
                  <Core.Stepper value={item.quantity} disabled={busy} onChange={(quantity) => update.mutate({ productId: item.productId, quantity })} />
                  <Core.ActionButton variant="danger" label={t('miniCartPage.actions.remove')} disabled={busy} icon={<Core.Icon name="trash" />} onPress={() => remove.mutate(item.productId)} />
                </Core.XStack>
              </Core.XStack>
            </Core.Panel>
          ))}
          <Core.Panel>
            <Core.LeFormProvider methods={methods}>
              <Core.LeTextInput name="couponCode" label={t('store.couponCode')} rules={{ required: 'validation.couponInvalid', minLength: { value: 3, message: 'validation.couponInvalid' } }} onSubmitEditing={() => void apply()} />
              <Core.ActionButton variant="outline" label={t('store.applyCoupon')} loading={coupon.isPending} onPress={() => void apply()} />
            </Core.LeFormProvider>
            {data.appliedCouponCode ? <Core.Badge label={data.appliedCouponCode} /> : null}
            <Core.Text>{t('commerce.orderSummary.subtotal')}: {formatTry(data.subtotalTry)}</Core.Text>
            <Core.Text>{t('commerce.orderSummary.discount')}: {formatTry(data.discountTry)}</Core.Text>
            <Core.Text fontSize={20} fontWeight="700">{t('commerce.orderSummary.total')}: {formatTry(data.totalTry)}</Core.Text>
            <Core.LeLink href="/checkout"><Core.ActionButton label={t('cartPage.actions.continueCheckout')} disabled={busy} /></Core.LeLink>
          </Core.Panel>
        </>
      )}
    </Core.QueryState>
  )
}

export const CartScreen = () => {
  const { t } = useTranslation()
  return (
    <Core.AppLayout>
      <Core.Title>{t('cartPage.header.title')}</Core.Title>
      <Gate><CartContent /></Gate>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/checkout/CheckoutScreen.tsx`

```tsx
'use client'
import { createIdempotencyKey, formatTry, type Buyer } from '@my/core'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useRef } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Gate } from '../shared'

const FIELDS: Array<keyof Buyer> = ['name', 'surname', 'email', 'gsmNumber', 'city', 'country', 'address']

// Kart bilgisi uygulamada TOPLANMAZ: iyzico'nun barındırılan 3DS ödeme sayfasına yönlendirilir.
const CheckoutForm = () => {
  const { t } = useTranslation()
  const cart = Query.useCartQuery()
  const { session } = Query.useSession()
  const pay = Query.useInitializePaymentMutation()
  const methods = useForm<Buyer>({
    defaultValues: { name: '', surname: '', email: '', gsmNumber: '', city: '', country: 'Turkey', address: '' },
  })
  // Aynı sepet + alıcı için aynı anahtar kullanılır; çift tıklama ikinci ödeme açmaz.
  const attempt = useRef({ signature: '', key: '' })

  const submit = methods.handleSubmit((buyer) => {
    const body = { villageId: session!.villageId, buyer }
    const signature = JSON.stringify([body, cart.data?.items, cart.data?.totalTry])
    if (attempt.current.signature !== signature) attempt.current = { signature, key: createIdempotencyKey() }
    pay.mutate({ body, key: attempt.current.key }, {
      onSuccess: (result) => Core.openExternal(result.paymentPageUrl),
      // Başarısız denemeden sonra yeni deneme yeni anahtar alır (ağ hatasında anahtar korunur).
      onError: (error) => {
        if ((error as { code?: string }).code !== 'NETWORK_ERROR') attempt.current = { signature: '', key: '' }
      },
    })
  })

  return (
    <Core.QueryState query={cart} isEmpty={!cart.data?.items.length} emptyKey="cartPage.empty.title">
      <Core.Panel>
        <Core.LeFormProvider methods={methods}>
          {FIELDS.map((name) => (
            <Core.LeTextInput key={name} name={name} label={t(`checkout.buyer.${name}`)}
              rules={{ required: 'validation.required', ...(name === 'email' ? { pattern: { value: /^\S+@\S+\.\S+$/, message: 'validation.email' } } : {}) }} />
          ))}
        </Core.LeFormProvider>
        <Core.Text fontSize={20} fontWeight="700">{t('commerce.orderSummary.total')}: {formatTry(cart.data?.totalTry ?? 0)}</Core.Text>
        <Core.ActionButton label={t('checkoutPage.form.payNow')} loading={pay.isPending} onPress={() => void submit()} />
      </Core.Panel>
    </Core.QueryState>
  )
}

export const CheckoutScreen = () => {
  const { t } = useTranslation()
  return (
    <Core.AppLayout>
      <Core.Title>{t('checkoutPage.breadcrumb.current')}</Core.Title>
      <Gate><CheckoutForm /></Gate>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/checkout/OrderScreen.tsx`

```tsx
'use client'
import { formatTry } from '@my/core'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useTranslation } from 'react-i18next'
import { Gate, useTx } from '../shared'

const OrderContent = ({ orderNumber }: { orderNumber: string }) => {
  const { t } = useTranslation()
  const tx = useTx()
  const order = Query.useOrderQuery(orderNumber)
  const data = order.data
  return (
    <Core.QueryState query={order} isEmpty={!orderNumber}>
      {data ? (
        <Core.Panel>
          <Core.Title sub={data.orderNumber}>{t(`order.payment.${data.paymentStatus}`)}</Core.Title>
          {data.items.map((item) => (
            <Core.Text key={item.productName}>{item.quantity} × {tx(item.productName)}</Core.Text>
          ))}
          <Core.Text fontWeight="700">{formatTry(data.totalTry)}</Core.Text>
          {data.paymentStatus === 'paid' ? (
            <Core.LeLink href="/automation"><Core.ActionButton label={t('orderSuccessPage.actions.openAutomation')} /></Core.LeLink>
          ) : null}
        </Core.Panel>
      ) : null}
    </Core.QueryState>
  )
}

export const OrderScreen = ({ orderNumber }: { orderNumber: string }) => (
  <Core.AppLayout>
    <Gate><OrderContent orderNumber={orderNumber} /></Gate>
  </Core.AppLayout>
)
```

**File:** `packages/app/features/content/InfoScreen.tsx`

```tsx
'use client'
import type { CookiePreferences } from '@my/core'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const PAGES = {
  mobileSync: {
    title: 'desktopMobileSyncPage.title',
    lines: ['openSettings', 'saveProgress', 'linkAccount', 'openOnPc'].map((k) => `desktopMobileSyncPage.steps.${k}`),
  },
  faq: { title: 'desktopFaqPage.title', lines: ['q1', 'a1', 'q2', 'a2', 'q3', 'a3'].map((k) => `desktopFaqPage.items.${k}`) },
}

// Statik bilgi sayfaları tek bileşende.
export const InfoScreen = ({ page }: { page: keyof typeof PAGES }) => {
  const { t } = useTranslation()
  return (
    <Core.AppLayout>
      <Core.Title>{t(PAGES[page].title)}</Core.Title>
      {PAGES[page].lines.map((key) => <Core.Panel key={key}><Core.Text>{t(key)}</Core.Text></Core.Panel>)}
    </Core.AppLayout>
  )
}

export const SettingsScreen = () => {
  const { t, i18n } = useTranslation()
  const { isAuthenticated } = Query.useSession()
  const save = Query.useCookiePreferencesMutation()
  const [prefs, setPrefs] = useState<CookiePreferences>({ necessary: true, analytics: false, marketing: false })
  const persist = () => {
    if (isAuthenticated) return save.mutate(prefs)
    try {
      globalThis.localStorage?.setItem('tm.cookies', JSON.stringify(prefs))
    } catch {
      // depolama yoksa tercih bu oturumla sınırlı kalır
    }
  }
  return (
    <Core.AppLayout>
      <Core.Title sub={t('legalPage.sellerBody')}>{t('legalPage.title')}</Core.Title>
      <Core.Chips value={i18n.language} onChange={(l) => void i18n.changeLanguage(l)} options={[{ value: 'en', label: 'English' }, { value: 'tr', label: 'Türkçe' }]} />
      <Core.Panel>
        <Core.Text fontWeight="700">{t('legal.cookieBanner.title')}</Core.Text>
        <Core.SwitchRow label={t('legal.cookies.necessary')} checked disabled onChange={() => undefined} />
        {(['analytics', 'marketing'] as const).map((key) => (
          <Core.SwitchRow key={key} label={t(`legal.cookies.${key}`)} checked={prefs[key]} onChange={(v) => setPrefs({ ...prefs, [key]: v })} />
        ))}
        <Core.ActionButton label={t('settingsPage.actions.save')} loading={save.isPending} onPress={persist} />
      </Core.Panel>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/content/LandingScreen.tsx`

```tsx
'use client'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

const STEPS = ['install', 'sync', 'automate'] as const

export const LandingScreen = () => {
  const { t } = useTranslation()
  const release = Query.useDesktopReleaseQuery()
  return (
    <Core.AppLayout variant="landing">
      <Core.Title sub={t('promoLandingPage.hero.subtitle')}>{t('promoLandingPage.hero.title')}</Core.Title>
      <Core.QueryState query={release}>
        <Core.XStack gap="2" flexWrap="wrap">
          {([['Windows', release.data?.windowsUrl], ['macOS', release.data?.macUrl]] as const).map(([label, url]) => (
            <Core.ActionButton key={label} label={`${label} ${release.data?.version ?? ''}`} disabled={!url} onPress={() => url && Core.openExternal(url)} />
          ))}
        </Core.XStack>
        <Core.Text fontSize={12}>SHA-256: {release.data?.sha256}</Core.Text>
      </Core.QueryState>
      {STEPS.map((step) => (
        <Core.Panel key={step}>
          <Core.Text fontWeight="700">{t(`promoLandingPage.steps.${step}Title`)}</Core.Text>
          <Core.Text>{t(`promoLandingPage.steps.${step}Body`)}</Core.Text>
        </Core.Panel>
      ))}
    </Core.AppLayout>
  )
}

export const ComingSoonScreen = () => {
  const { t } = useTranslation()
  const wait = Query.useWaitlistMutation()
  const methods = useForm({ defaultValues: { email: '' } })
  const submit = methods.handleSubmit(({ email }) => wait.mutate({ email, feature: 'coop-tournaments' }, { onSuccess: () => methods.reset() }))
  return (
    <Core.AppLayout>
      <Core.Title sub={t('comingSoonPage.subtitle')}>{t('comingSoonPage.title')}</Core.Title>
      <Core.LeFormProvider methods={methods}>
        <Core.LeTextInput name="email" label={t('checkout.buyer.email')} rules={{ required: 'validation.required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'validation.email' } }} />
        <Core.ActionButton label={t('store.joinWaitlist')} loading={wait.isPending} onPress={() => void submit()} />
      </Core.LeFormProvider>
      <Core.LeLink href="/home"><Core.ActionButton variant="outline" label={t('comingSoonPage.actions.backHome')} /></Core.LeLink>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/shared.tsx`

```tsx
'use client'
import { formatTry, type Product } from '@my/core'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useTranslation } from 'react-i18next'

// API bazı alanlarda i18n key, sözleşme örneklerinde ise düz metin döndürüyor: ikisini de destekler.
export const useTx = () => {
  const { t } = useTranslation()
  return (value?: string) => (value ? t(value, { defaultValue: value }) : '')
}

export const ProductGrid = ({ products }: { products: Product[] }) => {
  const { t } = useTranslation()
  const tx = useTx()
  const { isAuthenticated } = Query.useSession()
  const nav = Core.useNavigate()
  const add = Query.useAddToCartMutation()
  return (
    <Core.XStack flexWrap="wrap" gap="3">
      {products.map((product) => (
        <Core.Card key={product.id} width={250} borderWidth={1} borderColor="borderColor" padding="3" gap="2">
          <Core.Image src={product.imageUrl} width="100%" height={130} objectFit="contain" alt={tx(product.name)} />
          {product.badge || product.badgeKey ? <Core.Badge label={tx(product.badgeKey ?? product.badge)} /> : null}
          <Core.Text fontWeight="700">{tx(product.name)}</Core.Text>
          <Core.Text color="green10" fontWeight="600">{formatTry(product.priceTry)}</Core.Text>
          <Core.ActionButton
            label={product.stock === 0 ? t('states.outOfStock') : t('commerce.itemListing.addToCart')}
            disabled={product.stock === 0}
            loading={add.isPending && add.variables?.productId === product.id}
            onPress={() => (isAuthenticated ? add.mutate({ productId: product.id, quantity: 1 }) : nav.push('/login'))}
          />
        </Core.Card>
      ))}
    </Core.XStack>
  )
}

// Oturum / rol isteyen ekranlar için ortak kapı.
export const Gate = ({ admin, children }: { admin?: boolean; children: React.ReactNode }) => {
  const { t } = useTranslation()
  const { isReady, isAuthenticated, isAdmin } = Query.useSession()
  if (!isReady) return <Core.Spinner />
  if (!isAuthenticated)
    return (
      <Core.Panel>
        <Core.Text>{t('auth.required')}</Core.Text>
        <Core.LeLink href="/login"><Core.ActionButton label={t('auth.signIn')} /></Core.LeLink>
      </Core.Panel>
    )
  if (admin && !isAdmin) return <Core.Text role="alert">{t('errors.auth.forbiddenRole')}</Core.Text>
  return <>{children}</>
}
```

**File:** `packages/app/features/social/CommunityScreen.tsx`

```tsx
'use client'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Gate, useTx } from '../shared'

// Sözleşmede herkese açık gameItems listesi yok: gameItemId elle giriliyor.
const RequestForm = () => {
  const { t } = useTranslation()
  const create = Query.useCreateRequestMutation()
  const methods = useForm({ defaultValues: { gameItemId: '', quantityNeeded: '1' } })
  const submit = methods.handleSubmit((v) =>
    create.mutate({ requestType: 'train_crate', gameItemId: v.gameItemId.trim(), quantityNeeded: Number(v.quantityNeeded) }, { onSuccess: () => methods.reset() }))
  return (
    <Core.Panel>
      <Core.LeFormProvider methods={methods}>
        <Core.LeTextInput name="gameItemId" label={t('community.gameItemId')} rules={{ required: 'validation.required' }} />
        <Core.LeTextInput name="quantityNeeded" numeric label={t('communityPage.form.quantityLabel')}
          rules={{ validate: (v) => (/^[1-5]$/.test(String(v)) ? true : 'errors.community.maxItemsExceeded') }} />
        <Core.ActionButton label={t('communityPage.form.submit')} loading={create.isPending} onPress={() => void submit()} />
      </Core.LeFormProvider>
    </Core.Panel>
  )
}

export const CommunityScreen = () => {
  const { t } = useTranslation()
  const tx = useTx()
  const [page, setPage] = useState(1)
  const list = Query.useCommunityQuery(page)
  const help = Query.useHelpMutation()
  const nav = Core.useNavigate()
  const { isAuthenticated } = Query.useSession()
  return (
    <Core.AppLayout>
      <Core.Title sub={t('communityPage.subtitle')}>{t('communityPage.title')}</Core.Title>
      <Gate><RequestForm /></Gate>
      <Core.QueryState query={list} isEmpty={!list.data?.items.length}>
        {list.data?.items.map((item) => (
          <Core.Panel key={item.id}>
            <Core.Text fontWeight="700">{item.villageName} · {tx(item.itemName)}</Core.Text>
            <Core.Text>{item.quantityFulfilled} / {item.quantityNeeded}</Core.Text>
            <Core.ActionButton label={t('community.helpOne')} loading={help.isPending && help.variables?.id === item.id}
              disabled={item.quantityFulfilled >= item.quantityNeeded}
              onPress={() => (isAuthenticated ? help.mutate({ id: item.id, quantityGiven: 1 }) : nav.push('/login'))} />
          </Core.Panel>
        ))}
      </Core.QueryState>
      <Core.XStack gap="2">
        <Core.ActionButton variant="outline" label={t('tablePagination.prev')} disabled={page === 1} onPress={() => setPage(page - 1)} />
        <Core.ActionButton variant="outline" label={t('tablePagination.next')} disabled={(list.data?.items.length ?? 0) < 20} onPress={() => setPage(page + 1)} />
      </Core.XStack>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/social/ReferralScreen.tsx`

```tsx
'use client'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Gate } from '../shared'

const Referral = () => {
  const { t } = useTranslation()
  const summary = Query.useReferralQuery(true)
  const claim = Query.useClaimReferralMutation()
  const methods = useForm({ defaultValues: { referralCode: '' } })
  const submit = methods.handleSubmit((values) => claim.mutate(values, { onSuccess: () => methods.reset() }))
  return (
    <Core.QueryState query={summary}>
      <Core.Panel>
        <Core.Text>{t('referralPage.ownCode.title')}</Core.Text>
        <Core.Text fontSize={22} fontWeight="700">{summary.data?.referralCode}</Core.Text>
        <Core.Text>{summary.data?.shareUrl}</Core.Text>
        <Core.Text>{t('referral.stats', { count: summary.data?.invitedCount, coins: summary.data?.earnedTmCoins })}</Core.Text>
      </Core.Panel>
      <Core.Panel>
        <Core.LeFormProvider methods={methods}>
          <Core.LeTextInput name="referralCode" label={t('referralPage.match.inputLabel')} rules={{ required: 'validation.required' }} onSubmitEditing={() => void submit()} />
          <Core.ActionButton label={t('referralPage.match.submit')} loading={claim.isPending} onPress={() => void submit()} />
        </Core.LeFormProvider>
      </Core.Panel>
      {summary.data?.inviteHistory.map((invite) => (
        <Core.Text key={invite.invitedUsername}>{invite.invitedUsername} · +{invite.rewardTmCoins}</Core.Text>
      ))}
    </Core.QueryState>
  )
}

export const ReferralScreen = () => {
  const { t } = useTranslation()
  return (
    <Core.AppLayout>
      <Core.Title sub={t('referralPage.subtitle')}>{t('referralPage.title')}</Core.Title>
      <Gate><Referral /></Gate>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/store/CatalogSearchScreen.tsx`

```tsx
'use client'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ProductGrid, useTx } from '../shared'

// /marketplace ve /search aynı ekran: variant='search' wiki sonuçlarını da gösterir.
export const CatalogSearchScreen = ({ variant = 'marketplace', initialQuery = '', category }: {
  variant?: 'marketplace' | 'search'; initialQuery?: string; category?: string
}) => {
  const { t } = useTranslation()
  const tx = useTx()
  const [text, setText] = useState(initialQuery)
  const [q, setQ] = useState(initialQuery)
  const [inStock, setInStock] = useState(false)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const timer = setTimeout(() => {
      setQ(text.trim())
      setPage(1)
    }, 300)
    return () => clearTimeout(timer)
  }, [text])

  const search = Query.useProductSearchQuery({ q, category, inStock: inStock || undefined, page, limit: 20 })
  const pagination = search.data?.pagination
  const isSearch = variant === 'search'

  return (
    <Core.AppLayout>
      <Core.Title sub={t(isSearch ? 'searchPage.subtitle' : 'itemMarket.header.subtitle')}>
        {t(isSearch ? 'searchPage.title' : 'itemMarket.header.title')}
      </Core.Title>
      <Core.SearchInput value={text} onChangeText={setText} placeholder={t('searchPage.input.placeholder')} />
      <Core.SwitchRow label={t('commerce.itemListing.stockBadge')} checked={inStock} onChange={(v) => { setInStock(v); setPage(1) }} />
      <Core.QueryState query={search} isEmpty={!search.data?.products.length && !(isSearch && search.data?.wikiMatches.length)}>
        <ProductGrid products={search.data?.products ?? []} />
        {isSearch && search.data?.wikiMatches.length ? (
          <Core.Panel>
            <Core.Text fontWeight="700">{t('searchPage.tabs.wiki')}</Core.Text>
            {search.data.wikiMatches.map((match) => (
              <Core.LeLink key={match.id} href={`/wiki/${match.slug}`}><Core.Text color="green10">{tx(match.title)}</Core.Text></Core.LeLink>
            ))}
          </Core.Panel>
        ) : null}
        {pagination && pagination.total > pagination.limit ? (
          <Core.XStack gap="2" alignItems="center">
            <Core.ActionButton variant="outline" label={t('tablePagination.prev')} disabled={page <= 1} onPress={() => setPage(page - 1)} />
            <Core.Text>{page}</Core.Text>
            <Core.ActionButton variant="outline" label={t('tablePagination.next')} disabled={page * pagination.limit >= pagination.total} onPress={() => setPage(page + 1)} />
          </Core.XStack>
        ) : null}
      </Core.QueryState>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/store/CurrencyPacksScreen.tsx`

```tsx
'use client'
import type { CurrencyTab } from '@my/core'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ProductGrid } from '../shared'

const TABS: CurrencyTab[] = ['tcash', 'gold', 'tmcoin', 'bundle']

export const CurrencyPacksScreen = () => {
  const { t } = useTranslation()
  const [tab, setTab] = useState<CurrencyTab>('tcash')
  const products = Query.useCurrencyQuery(tab)
  return (
    <Core.AppLayout>
      <Core.Title sub={t('currencyPacks.header.subtitle')}>{t('currencyPacks.header.title')}</Core.Title>
      <Core.Chips value={tab} onChange={setTab} options={TABS.map((value) => ({ value, label: t(`store.tabs.${value}`) }))} />
      <Core.QueryState query={products} isEmpty={!products.data?.items.length}>
        <ProductGrid products={products.data?.items ?? []} />
      </Core.QueryState>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/store/HomeScreen.tsx`

```tsx
'use client'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useTranslation } from 'react-i18next'
import { ProductGrid, useTx } from '../shared'

const HERO_LINKS = [
  { href: '/green-cash-gold', labelKey: 'storeHome.hero.tcashCta' },
  { href: '/marketplace', labelKey: 'storeHome.hero.itemsCta' },
  { href: '/automation', labelKey: 'storeHome.hero.automationCta' },
]

export const HomeScreen = () => {
  const { t } = useTranslation()
  const tx = useTx()
  const home = Query.useHomeQuery()
  return (
    <Core.AppLayout>
      <Core.Title sub={t('storeHome.hero.subtitle')}>{t('storeHome.hero.title')}</Core.Title>
      <Core.XStack flexWrap="wrap" gap="2">
        {HERO_LINKS.map((link) => (
          <Core.LeLink key={link.href} href={link.href}><Core.ActionButton label={t(link.labelKey)} /></Core.LeLink>
        ))}
      </Core.XStack>
      <Core.QueryState query={home}>
        {home.data?.userSummary ? (
          <Core.Panel>
            <Core.Text fontWeight="700">{home.data.userSummary.villageName}</Core.Text>
            <Core.Text>{t('store.tmCoins', { count: home.data.userSummary.tmCoinBalance })}</Core.Text>
          </Core.Panel>
        ) : null}
        <Core.Title>{t('storeHome.categories.sectionTitle')}</Core.Title>
        <Core.XStack flexWrap="wrap" gap="2">
          {home.data?.categories.map((category) => (
            <Core.LeLink key={category.id} href={`/search?category=${encodeURIComponent(category.name)}`}>
              <Core.Badge label={tx(category.name)} />
            </Core.LeLink>
          ))}
        </Core.XStack>
        <Core.Title>{t('storeHome.featured.sectionTitle')}</Core.Title>
        <ProductGrid products={home.data?.featuredPackages ?? []} />
      </Core.QueryState>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/features/wiki/WikiScreen.tsx`

```tsx
'use client'
import { parseMarkdown, type WikiEntry } from '@my/core'
import * as Query from '@my/query'
import * as Core from '@my/ui'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTx } from '../shared'

const Article = ({ entry }: { entry: WikiEntry }) => (
  <Core.Panel>
    <Core.Title>{entry.title}</Core.Title>
    {parseMarkdown(entry.contentMarkdown).map((block, i) => {
      if (block.type === 'table') return <Core.Table key={i} head={block.head} rows={block.rows} />
      const text = block.text.replace(/\*\*/g, '')
      return (
        <Core.Text key={i} fontWeight={block.type === 'heading' ? '700' : '400'} fontSize={block.type === 'heading' ? 18 : 14}
          {...(block.type === 'note' ? { backgroundColor: 'color3', padding: '3' } : {})}>
          {text}
        </Core.Text>
      )
    })}
  </Core.Panel>
)

export const WikiScreen = () => {
  const { t, i18n } = useTranslation()
  const tx = useTx()
  const [menuSlug, setMenuSlug] = useState('')
  const [q, setQ] = useState('')
  const menus = Query.useWikiMenusQuery(i18n.language)
  const entries = Query.useWikiEntriesQuery({ menuSlug: menuSlug || undefined, lang: i18n.language, q: q || undefined })
  return (
    <Core.AppLayout>
      <Core.Title sub={t('wikiPage.subtitle')}>{t('wikiPage.title')}</Core.Title>
      <Core.QueryState query={menus}>
        <Core.Chips value={menuSlug} onChange={setMenuSlug}
          options={[{ value: '', label: t('searchPage.tabs.all') }, ...(menus.data ?? []).map((m) => ({ value: m.slug, label: tx(m.title ?? m.slug) }))]} />
      </Core.QueryState>
      <Core.SearchInput value={q} onChangeText={setQ} placeholder={t('wikiPage.filter.placeholder')} />
      <Core.QueryState query={entries} isEmpty={!entries.data?.items.length}>
        {entries.data?.items.map((entry) => (
          <Core.LeLink key={entry.id} href={`/wiki/${entry.slug}`}>
            <Core.Panel><Core.Text fontWeight="700">{entry.title}</Core.Text></Core.Panel>
          </Core.LeLink>
        ))}
      </Core.QueryState>
    </Core.AppLayout>
  )
}

export const WikiEntryScreen = ({ slug }: { slug: string }) => {
  const { t, i18n } = useTranslation()
  const entry = Query.useWikiEntryQuery(slug, i18n.language)
  return (
    <Core.AppLayout>
      <Core.LeLink href="/wiki"><Core.Text color="green10">{t('wikiDetailPage.actions.back')}</Core.Text></Core.LeLink>
      <Core.QueryState query={entry}>{entry.data ? <Article entry={entry.data} /> : null}</Core.QueryState>
    </Core.AppLayout>
  )
}
```

**File:** `packages/app/package.json`

```json
{
  "name": "app",
  "version": "0.0.0",
  "private": true,
  "dependencies": { "@my/ui": "*", "@my/core": "*", "@my/query": "*", "@my/config": "*", "i18next": "*" }
}
```

**File:** `packages/app/provider/index.tsx`

```tsx
'use client'
import config from '@my/config/src/tamagui.config'
import { configureApi } from '@my/core'
import tr from '@my/core/src/i18n/tr.json'
import en from '@my/core/src/i18n/en.json'
import { QueryClient, QueryClientProvider } from '@my/query'
import i18n from 'i18next'
import { useState } from 'react'
import { initReactI18next } from 'react-i18next'
import { TamaguiProvider } from 'tamagui'

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: { en: { translation: en }, tr: { translation: tr } },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  })
}

export const Provider = ({ children, api }: { children: React.ReactNode; api?: Parameters<typeof configureApi>[0] }) => {
  const [client] = useState(() => {
    if (api) configureApi(api)
    return new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, retry: 1 } } })
  })
  return (
    <TamaguiProvider config={config} defaultTheme="light">
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    </TamaguiProvider>
  )
}
```

**File:** `packages/config/package.json`

```json
{
  "name": "@my/config",
  "version": "0.0.0",
  "private": true,
  "dependencies": { "tamagui": "3.3.3", "@tamagui/config": "3.3.3" }
}
```

**File:** `packages/config/src/tamagui.config.ts`

```ts
import { defaultConfig } from '@tamagui/config/v5'
import { createTamagui } from 'tamagui'

// Tamagui varsayılan v5 tabanı + DESIGN.md'den gelen marka renkleri (themes/brand.ts).
// DESIGN.md paylaşılmadığı için renkler CONFIG_CORE_I18N_TASLAGI.md'den alınmıştır.
import { brand } from './themes/brand'

export const config = createTamagui({
  ...defaultConfig,
  // Uzun prop adları (padding, backgroundColor) kullanılır; kısaltmalar kapalı.
  shorthands: {},
  themes: {
    ...defaultConfig.themes,
    light: {
      ...defaultConfig.themes.light,
      background: brand.background,
      color: brand.onSurface,
      borderColor: brand.outlineVariant,
    },
  },
})
export default config
export type AppConfig = typeof config

declare module 'tamagui' {
  interface TamaguiCustomConfig extends AppConfig {}
}
```

**File:** `packages/config/src/themes/brand.ts`

```ts
export const brand = {
  background: '#FFFFFF', surfaceContainerLow: '#EFF5ED', surfaceContainer: '#EAF0E7',
  onSurface: '#171D18', onSurfaceVariant: '#3E4A40', outlineVariant: '#BDCABD',
  primary: '#006A38', secondary: '#904D00', tertiary: '#BA0035', info: '#0369A1',
} as const
```

**File:** `packages/core/package.json`

```json
{
  "name": "@my/core",
  "version": "0.0.0",
  "private": true, "main": "src/index.ts",
  "dependencies": {  }
}
```

**File:** `packages/core/src/constants/index.ts`

```ts
export const NAV_LINKS = [
  { href: '/home', labelKey: 'homeSidebarPage.nav.home' },
  { href: '/green-cash-gold', labelKey: 'homeSidebarPage.nav.tcash' },
  { href: '/marketplace', labelKey: 'homeSidebarPage.nav.marketplace' },
  { href: '/automation', labelKey: 'homeSidebarPage.nav.automation' },
  { href: '/refer-a-friend', labelKey: 'homeSidebarPage.nav.referral' },
  { href: '/community', labelKey: 'homeSidebarPage.nav.community' },
  { href: '/wiki', labelKey: 'footer.links.townshipWiki' },
] as const

export const ADMIN_LINKS = [
  { href: '/admin/categories', labelKey: 'adminProductsPage.nav.categories' },
  { href: '/admin/products', labelKey: 'adminCategoriesPage.nav.products' },
  { href: '/admin/coupons', labelKey: 'adminProductsPage.nav.coupons' },
  { href: '/admin/wiki', labelKey: 'adminModerationPage.nav.wiki' },
] as const

export const AUTOMATION_LINKS = [
  { href: '/automation', labelKey: 'automationBarnPage.tabs.barn' },
  { href: '/automation/factories', labelKey: 'automationBarnPage.tabs.factories' },
  { href: '/automation/farming', labelKey: 'automationBarnPage.tabs.farming' },
  { href: '/automation/logistics', labelKey: 'automationBarnPage.tabs.logistics' },
] as const
```

**File:** `packages/core/src/index.ts`

```ts
export * from './type'
export * from './services'
export * from './utils'
export * from './constants'
```

**File:** `packages/core/src/services/http-client.ts`

```ts
import type { ApiFailure, ApiSuccess, ClientId, TokenPair } from '../type'

export interface Session { accessToken: string; refreshToken: string; roles: string[]; villageId: string }
export interface TokenStorage {
  get: () => Promise<Session | null>
  set: (session: Session | null) => Promise<void>
}

const KEY = 'tm.session'
let memory: Session | null = null

// Web varsayılanı. Expo ve Electron, configureApi ile güvenli depolama adaptörü verir.
const defaultStorage: TokenStorage = {
  get: async () => {
    try {
      const raw = globalThis.localStorage?.getItem(KEY)
      return raw ? (JSON.parse(raw) as Session) : memory
    } catch {
      return memory
    }
  },
  set: async (session) => {
    memory = session
    try {
      if (session) globalThis.localStorage?.setItem(KEY, JSON.stringify(session))
      else globalThis.localStorage?.removeItem(KEY)
    } catch {
      // depolama kapalıysa oturum yalnızca bellekte kalır
    }
  },
}

export const apiConfig = {
  baseUrl: 'http://localhost:4000',
  clientId: 'township-market-web' as ClientId,
  storage: defaultStorage,
}
export const configureApi = (next: Partial<typeof apiConfig>) => Object.assign(apiConfig, next)

const listeners = new Set<() => void>()
export const sessionStore = {
  get: () => apiConfig.storage.get(),
  set: async (session: Session | null) => {
    await apiConfig.storage.set(session)
    listeners.forEach((listener) => listener())
  },
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => void listeners.delete(listener)
  },
}

export class ApiError extends Error {
  constructor(
    public code: string,
    public messageKey: string,
    public status: number,
    public params?: Record<string, string | number>
  ) {
    super(code)
    this.name = 'ApiError'
  }
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  query?: object
  headers?: Record<string, string>
  anonymous?: boolean
}

const buildUrl = (path: string, query?: object) => {
  const params = Object.entries(query ?? {})
    .filter(([, value]) => value !== undefined && value !== '' && value !== null)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
  return `${apiConfig.baseUrl}${path}${params.length ? `?${params.join('&')}` : ''}`
}

const send = async (path: string, options: RequestOptions, token?: string) => {
  try {
    return await fetch(buildUrl(path, options.query), {
      method: options.method ?? 'GET',
      headers: {
        Accept: 'application/json',
        ...(options.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    })
  } catch {
    throw new ApiError('NETWORK_ERROR', 'errors.common.network', 0)
  }
}

// Eşzamanlı 401'lerde tek refresh yapılır: rotasyonda eski token'ı iki kez göndermek reuse tespitini tetikler.
let refreshing: Promise<Session | null> | null = null

const refreshSession = (stale: Session) => {
  refreshing ??= (async () => {
    const current = await sessionStore.get()
    if (current && current.accessToken !== stale.accessToken) return current
    const res = await send('/api/v1/auth/refresh', {
      method: 'POST',
      body: { refreshToken: stale.refreshToken, clientId: apiConfig.clientId },
    })
    if (res.status === 401 || res.status === 403) {
      await sessionStore.set(null)
      return null
    }
    const json = (await res.json()) as ApiSuccess<TokenPair>
    if (!res.ok || !json.success) return null
    const next = { ...stale, accessToken: json.data.accessToken, refreshToken: json.data.refreshToken }
    await sessionStore.set(next)
    return next
  })().finally(() => {
    refreshing = null
  })
  return refreshing
}

export const request = async <T>(path: string, options: RequestOptions = {}): Promise<T> => {
  const session = options.anonymous ? null : await sessionStore.get()
  let res = await send(path, options, session?.accessToken)
  if (res.status === 401 && session) {
    const next = await refreshSession(session)
    if (next) res = await send(path, options, next.accessToken)
  }
  const json = (await res.json().catch(() => null)) as ApiSuccess<T> | ApiFailure | null
  if (!json) throw new ApiError('INVALID_RESPONSE', 'errors.common.unexpected', res.status)
  if (!res.ok || !json.success) {
    const error = (json as ApiFailure).error
    throw new ApiError(
      error?.code ?? 'UNKNOWN',
      error?.messageKey ?? 'errors.common.unexpected',
      res.status,
      error?.messageParams
    )
  }
  return json.data
}
```

**File:** `packages/core/src/services/index.ts`

```ts
import type * as T from '../type'
import { apiConfig, request, sessionStore } from './http-client'

export * from './http-client'

const V1 = '/api/v1'
const id = encodeURIComponent

export const authService = {
  login: async (body: Omit<T.LoginRequest, 'clientId'>) => {
    const data = await request<T.LoginResponse>(`${V1}/auth/login`, {
      method: 'POST', body: { ...body, clientId: apiConfig.clientId }, anonymous: true,
    })
    await sessionStore.set({
      accessToken: data.accessToken, refreshToken: data.refreshToken,
      roles: data.user.roles, villageId: data.user.villageId,
    })
    return data
  },
  register: (body: Omit<T.RegisterRequest, 'clientId'>) =>
    request<unknown>(`${V1}/auth/register`, { method: 'POST', body: { ...body, clientId: apiConfig.clientId }, anonymous: true }),
  // Sözleşmede logout ucu yok: yalnızca yerel oturum silinir.
  logout: () => sessionStore.set(null),
  connectVillage: (body: T.VillageConnectRequest) => request<unknown>(`${V1}/village/connect`, { method: 'POST', body }),
}

export const catalogService = {
  home: () => request<T.StorefrontHome>(`${V1}/storefront/home`),
  currency: (tab: T.CurrencyTab) =>
    request<T.ProductList>(`${V1}/products`, { query: { categorySlug: 'tcash-coins', tab } }),
  search: (params: T.ProductSearchParams) => request<T.ProductSearchResult>(`${V1}/products/search`, { query: params }),
}

export const cartService = {
  get: () => request<T.Cart>(`${V1}/cart`),
  add: (body: T.AddCartItemRequest) => request<T.Cart>(`${V1}/cart/items`, { method: 'POST', body }),
  update: (productId: string, body: T.UpdateCartItemRequest) =>
    request<T.Cart>(`${V1}/cart/items/${id(productId)}`, { method: 'PATCH', body }),
  remove: (productId: string) => request<T.Cart>(`${V1}/cart/items/${id(productId)}`, { method: 'DELETE' }),
  applyCoupon: (body: T.ApplyCouponRequest) => request<T.Cart>(`${V1}/cart/apply-coupon`, { method: 'POST', body }),
}

export const orderService = {
  initializePayment: (body: T.InitializePaymentRequest, idempotencyKey: string) =>
    request<T.InitializePaymentResponse>(`${V1}/payments/iyzico/initialize`, {
      method: 'POST', body, headers: { 'Idempotency-Key': idempotencyKey },
    }),
  get: (orderNumber: string) => request<T.Order>(`${V1}/orders/${id(orderNumber)}`),
}

export const socialService = {
  referralSummary: () => request<T.ReferralSummary>(`${V1}/referrals/summary`),
  claimReferral: (body: T.ReferralClaimRequest) => request<unknown>(`${V1}/referrals/claim`, { method: 'POST', body }),
  requests: (page: number) =>
    request<T.CommunityList>(`${V1}/community/requests`, { query: { status: 'open', page, limit: 20 } }),
  createRequest: (body: T.CreateCommunityRequest) => request<unknown>(`${V1}/community/requests`, { method: 'POST', body }),
  help: (requestId: string, body: T.HelpRequest) =>
    request<T.HelpResponse>(`${V1}/community/requests/${id(requestId)}/help`, { method: 'POST', body }),
}

export const automationService = {
  barn: () => request<T.Barn>(`${V1}/automation/barn`),
  syncBarn: (body: T.BarnSyncRequest) => request<T.BarnSyncResponse>(`${V1}/automation/barn/sync`, { method: 'POST', body }),
  ingestXml: (body: T.XmlIngestRequest) => request<T.XmlIngestResponse>(`${V1}/village/xml-ingest`, { method: 'POST', body }),
  factories: () => request<T.FactorySummary[]>(`${V1}/automation/factories`),
  factory: (code: string) => request<T.FactoryDetail>(`${V1}/automation/factories/${id(code)}`),
  queue: (code: string, body: T.QueueRequest) =>
    request<unknown>(`${V1}/automation/factories/${id(code)}/queue`, { method: 'POST', body }),
  collect: (code: string) => request<T.CollectResponse>(`${V1}/automation/factories/${id(code)}/collect`, { method: 'POST' }),
  farming: (body: T.FarmingSettings) => request<unknown>(`${V1}/automation/farming`, { method: 'PUT', body }),
  logistics: (body: T.LogisticsSettings) => request<unknown>(`${V1}/automation/logistics`, { method: 'PUT', body }),
  desktopBootstrap: () => request<T.DesktopBootstrap>(`${V1}/desktop/bootstrap`),
}

export const contentService = {
  wikiMenus: (lang: string) => request<T.WikiMenu[]>(`${V1}/wiki/menus`, { query: { lang } }),
  wikiEntries: (params: { menuSlug?: string; lang: string; level?: string; q?: string }) =>
    request<T.WikiEntryList>(`${V1}/wiki/entries`, { query: params }),
  wikiEntry: (slug: string, lang: string) => request<T.WikiEntry>(`${V1}/wiki/entries/${id(slug)}`, { query: { lang } }),
  cookiePreferences: (body: T.CookiePreferences) =>
    request<T.CookiePreferences>(`${V1}/users/cookie-preferences`, { method: 'PUT', body }),
  desktopRelease: () => request<T.DesktopRelease>(`${V1}/public/desktop-release`),
  waitlist: (body: T.WaitlistRequest) => request<unknown>(`${V1}/public/waitlist`, { method: 'POST', body }),
}

// Liste yanıtlarının şekli sözleşmede tanımlı değil (UNDOCUMENTED): düz dizi varsayıldı.
export const adminService = {
  categories: (search: string) => request<T.Category[]>(`${V1}/admin/categories`, { query: { search } }),
  createCategory: (body: T.CategoryInput) => request<T.Category>(`${V1}/admin/categories`, { method: 'POST', body }),
  toggleCategory: (categoryId: string) =>
    request<T.Category>(`${V1}/admin/categories/${id(categoryId)}/toggle-publish`, { method: 'PATCH' }),
  products: (categoryId?: string) => request<T.Product[]>(`${V1}/admin/products`, { query: { categoryId } }),
  createProduct: (body: T.ProductInput) => request<T.Product>(`${V1}/admin/products`, { method: 'POST', body }),
  updateProduct: (productId: string, body: Partial<T.ProductInput>) =>
    request<T.Product>(`${V1}/admin/products/${id(productId)}`, { method: 'PATCH', body }),
  bulkProducts: (products: T.ProductInput[]) =>
    request<T.BulkProductResult>(`${V1}/admin/products/bulk`, { method: 'POST', body: { products } }),
  bulkSample: () => request<unknown>(`${V1}/admin/products/bulk-sample`),
  coupons: (search: string) => request<T.Coupon[]>(`${V1}/admin/coupons`, { query: { search } }),
  createCoupon: (body: T.CouponInput) => request<T.Coupon>(`${V1}/admin/coupons`, { method: 'POST', body }),
  couponStatus: (couponId: string, action: T.CouponAction) =>
    request<T.Coupon>(`${V1}/admin/coupons/${id(couponId)}/status`, { method: 'PATCH', body: { action } }),
  wikiMenus: () => request<T.WikiMenu[]>(`${V1}/admin/wiki-menus`),
  createWikiMenu: (body: T.WikiMenuInput) => request<unknown>(`${V1}/admin/wiki-menus`, { method: 'POST', body }),
  updateWikiMenu: (menuId: string, body: Partial<T.WikiMenuInput>) =>
    request<unknown>(`${V1}/admin/wiki-menus/${id(menuId)}`, { method: 'PATCH', body }),
  wikiEntries: (menuSlug?: string) => request<T.WikiEntry[]>(`${V1}/admin/wiki-entries`, { query: { menuSlug } }),
  createWikiEntry: (body: T.WikiEntryInput) => request<unknown>(`${V1}/admin/wiki-entries`, { method: 'POST', body }),
  updateWikiEntry: (entryId: string, body: Partial<T.WikiEntryInput>) =>
    request<unknown>(`${V1}/admin/wiki-entries/${id(entryId)}`, { method: 'PATCH', body }),
}
```

**File:** `packages/core/src/type/index.ts`

```ts
// Kaynak: BACKEND_NESTJS_MIMARI_VE_API_SOZLESMESI.md
// "UNDOCUMENTED" notlu alanların/şekillerin sözleşmede yanıt örneği yoktur; backend ile teyit edilmelidir.

export interface ApiMeta { timestamp: string; requestId: string }
export interface ApiSuccess<T> { success: true; data: T; meta?: ApiMeta }
export interface ApiFailure {
  success: false
  error: { code: string; messageKey: string; messageParams?: Record<string, string | number>; statusCode: number }
}
export type ClientId = 'township-market-web' | 'township-market-desktop' | 'township-market-mobile'
export type Role = 'admin' | 'user'

// ---- Auth & kullanıcı
export interface AuthUser {
  userId: string; username: string; roles: Role[]; villageId: string
  villageName?: string; townLevel?: number
}
export interface LoginRequest { villageId: string; password: string; clientId: ClientId }
export interface RegisterRequest { username: string; email: string; password: string; villageId: string; clientId: ClientId }
export interface TokenPair { accessToken: string; refreshToken: string; expiresIn: number }
export interface LoginResponse extends TokenPair { tokenType: 'Bearer'; refreshExpiresIn: number; user: AuthUser }
export interface VillageConnectRequest { villageId: string } // UNDOCUMENTED

// ---- Katalog
export interface BundleItem { itemType?: string; gameItemId?: string; itemCode?: string; quantity: number }
export type ProductType = 'single' | 'bundle'
export interface Product {
  id: string; name: string; productType?: ProductType; categoryId?: string; categoryName?: string
  deliveryMethod?: string; priceTry: number; stock?: number; badge?: string; badgeKey?: string
  imageUrl: string; bundleItems?: BundleItem[]; slug?: string; isActive?: boolean
}
export interface Category {
  id: string; name: string; slug: string; icon?: string; sortOrder: number
  parentId?: string | null; isPublished?: boolean; productCount?: number
}
export interface StorefrontHome {
  categories: Category[]; featuredPackages: Product[]
  userSummary?: { villageId: string; villageName: string; cartItemCount: number; tmCoinBalance: number }
}
export type CurrencyTab = 'tcash' | 'gold' | 'tmcoin' | 'bundle'
export interface ProductList { items: Product[]; total: number }
export interface ProductSearchParams { q?: string; category?: string; inStock?: boolean; page?: number; limit?: number }
export interface WikiMatch { id: string; title: string; slug: string; levelRequired: number }
export interface ProductSearchResult {
  products: Product[]; wikiMatches: WikiMatch[]
  pagination: { page: number; limit: number; total: number }
}

// ---- Sepet, ödeme, sipariş
export interface CartItem {
  productId: string; productName: string; productType: ProductType; unitPriceTry: number
  quantity: number; imageUrl?: string; bundleItems: BundleItem[]
}
export interface Cart {
  cartId: string; villageId: string; items: CartItem[]; appliedCouponCode: string | null
  subtotalTry: number; discountTry: number; totalTry: number
}
export interface AddCartItemRequest { productId: string; quantity: number }
export interface UpdateCartItemRequest { quantity: number } // UNDOCUMENTED gövde
export interface ApplyCouponRequest { couponCode: string }
export interface Buyer {
  name: string; surname: string; email: string; gsmNumber: string; city: string; country: string; address: string
}
export interface InitializePaymentRequest { villageId: string; buyer: Buyer }
export interface InitializePaymentResponse {
  orderNumber: string; iyzicoToken: string; paymentPageUrl: string; checkoutFormContent: string
}
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'manual_review'
export type SyncStatus = 'pending_sync' | 'completed'
export interface Order {
  orderNumber: string; paymentStatus: PaymentStatus; syncStatus?: SyncStatus; totalTry: number; villageId: string
  items: Array<{ productName: string; quantity: number; bundleItems: BundleItem[] }>
}

// ---- Davet & topluluk
export interface ReferralSummary {
  referralCode: string; shareUrl: string; invitedCount: number; earnedTmCoins: number
  inviteHistory: Array<{ invitedUsername: string; rewardTmCoins: number; status: string; rewardedAt?: string }>
}
export interface ReferralClaimRequest { referralCode: string } // UNDOCUMENTED
export interface CommunityRequest {
  id: string; authorUsername: string; villageName: string; requestType: string; gameItemId: string
  itemCode: string; itemName: string; quantityNeeded: number; quantityFulfilled: number; status: string
}
export interface CommunityList { items: CommunityRequest[]; total?: number } // UNDOCUMENTED şekil
export interface CreateCommunityRequest { requestType: string; gameItemId: string; quantityNeeded: number }
export interface HelpRequest { quantityGiven: number }
export interface HelpResponse {
  id: string; gameItemId: string; quantityNeeded: number; quantityFulfilled: number
  helperBarnRemaining: number; status: string
}

// ---- Otomasyon & desktop
export interface BarnItem { itemCode: string; itemName: string; quantity: number; sourceOrderNumber?: string }
export interface Barn { villageId: string; latestXmlVersion: number; pendingItems: BarnItem[]; lastSyncAt: string | null }
export interface BarnSyncRequest { villageId: string; itemCodes: string[] }
export interface BarnSyncResponse {
  syncBatchId: string; syncedCount: number; newXmlVersion: number; newXmlHash: string
  isEncrypted: true; updatedEncodedXml: string; status: string; syncedAt: string
}
export interface FactorySummary { factoryCode: string; factoryName: string } // UNDOCUMENTED liste şekli
export interface QueueItem {
  queueItemId: string; itemCode: string; itemName: string; durationSeconds: number
  startedAt: string; endsAt: string; remainingSeconds: number; isReady: boolean; status: 'producing' | 'ready'
}
export interface FactoryDetail { factoryCode: string; factoryName: string; serverNow: string; productionQueue: QueueItem[] }
export interface QueueRequest { itemCode: string; quantity: number }
export interface CollectResponse { queueItemId: string; itemCode: string; collectedQuantity: number; status: string; collectedAt: string }
export interface FarmingSettings { autoPlant: boolean; autoHarvest: boolean; priorityCrop: string }
export interface LogisticsSettings { autoFillTrains: boolean; autoFillPlane: boolean; autoSendShips: boolean }
export interface DesktopBootstrap {
  clientVersionRequired: string; pendingSyncCount: number
  automationLicense: { isActive: boolean; expiresAt: string }
  villageProfile: { villageId: string; townLevel: number }
}
export interface DesktopRelease { version: string; windowsUrl: string; macUrl: string; sha256: string }
export interface WaitlistRequest { email: string; feature: string }
export interface XmlIngestRequest { rawEncodedXml: string; fileName: string }
export interface XmlIngestResponse {
  userId: string; villageId: string; villageName: string; townLevel: number
  xmlHash: string; version: number; isNewHistoryEntry: boolean
}

// ---- Wiki
export interface WikiMenu {
  id?: string; slug: string; icon?: string; title?: string; sortOrder: number
  parentId?: string | null; depth?: 1 | 2 | 3
}
export interface WikiEntry { id: string; menuSlug: string; slug: string; title: string; contentMarkdown: string }
export interface WikiEntryList { defaultLocale: string; resolvedLocale: string; menus: WikiMenu[]; items: WikiEntry[]; total: number }

// ---- Yasal
export interface CookiePreferences { necessary: boolean; analytics: boolean; marketing: boolean; updatedAt?: string }

// ---- Admin
export interface CategoryInput {
  name: string; slug: string; parentId: string | null; sortOrder: number; icon: string; isPublished: boolean
}
export interface ProductInput {
  name: string; productType: ProductType; categoryId: string; deliveryMethod: string; priceTry: number
  stock: number; badge?: string; badgeKey?: string; imageUrl: string; bundleItems: BundleItem[]
}
export interface BulkProductResult { insertedCount: number; failedCount: number; errors: unknown[]; insertedIds: string[] }
export type CouponStatus = 'scheduled' | 'active' | 'paused' | 'exhausted'
export interface CouponInput {
  code: string; discountType: 'percent'; discountValue: number; categoryScope: string
  minCartTry: number; usageLimit: number; startDate: string; expiryDate: string
}
export interface Coupon extends CouponInput { id: string; usedCount: number; status: CouponStatus }
export type CouponAction = 'activate' | 'pause' | 'renew'
export type Translations = Record<string, { title: string; description?: string; contentMarkdown?: string }>
export interface WikiMenuInput {
  slug: string; icon: string; sortOrder: number; isPublished: boolean; defaultLocale: 'en'; translations: Translations
  parentId?: string | null
}
export interface WikiEntryInput {
  menuSlug: string; slug: string; levelRequired: number; isPublished: boolean; defaultLocale: 'en'; translations: Translations
}
```

**File:** `packages/core/src/utils/index.ts`

```ts
import { ApiError } from '../services/http-client'

export const getApiErrorMessage = (error: unknown) =>
  error instanceof ApiError
    ? { key: error.messageKey, params: error.params }
    : { key: 'errors.common.unexpected', params: undefined }

export interface Toast { tone: 'success' | 'error' | 'info'; key: string; params?: Record<string, string | number> }
const listeners = new Set<(toast: Toast) => void>()
export const toastEmitter = {
  emit: (toast: Toast) => listeners.forEach((listener) => listener(toast)),
  subscribe: (listener: (toast: Toast) => void) => {
    listeners.add(listener)
    return () => void listeners.delete(listener)
  },
}

export const formatTry = (value: number, locale = 'tr-TR') =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'TRY' }).format(value)

export const createIdempotencyKey = () =>
  globalThis.crypto?.randomUUID?.() ??
  'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 3) | 8).toString(16)
  })

export type MarkdownBlock =
  | { type: 'heading'; text: string }
  | { type: 'note'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'table'; head: string[]; rows: string[][] }

const cells = (line: string) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())

// Wiki sözleşmesi: tek blok contentMarkdown -> ## başlık, > not, | tablo |
export const parseMarkdown = (source: string): MarkdownBlock[] => {
  const lines = source.split('\n')
  const blocks: MarkdownBlock[] = []
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!.trim()
    if (!line) continue
    if (line.startsWith('|')) {
      const table: string[] = []
      while (lines[i]?.trim().startsWith('|')) table.push(lines[i++]!)
      i--
      const [head = '', , ...rows] = table
      blocks.push({ type: 'table', head: cells(head), rows: rows.map(cells) })
    } else if (line.startsWith('#')) blocks.push({ type: 'heading', text: line.replace(/^#+\s*/, '') })
    else if (line.startsWith('>')) blocks.push({ type: 'note', text: line.replace(/^>\s*/, '') })
    else blocks.push({ type: 'paragraph', text: line })
  }
  return blocks
}
```

**File:** `packages/query/package.json`

```json
{
  "name": "@my/query",
  "version": "0.0.0",
  "private": true, "main": "src/index.ts",
  "dependencies": { "@my/core": "*", "@tanstack/react-query": "^5", "react": "^19" }
}
```

**File:** `packages/query/src/index.ts`

```ts
import { keepPreviousData, useMutation, useQuery, useQueryClient, type QueryKey } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import * as C from '@my/core'

export * from '@tanstack/react-query'

export const queryKeys = {
  home: ['home'], products: ['products'], cart: ['cart'], order: ['order'], referral: ['referral'],
  community: ['community'], barn: ['barn'], factories: ['factories'], wiki: ['wiki'],
  desktop: ['desktop'], admin: ['admin'],
} as const

export const useSession = () => {
  const client = useQueryClient()
  const [session, setSession] = useState<C.Session | null>(null)
  const [isReady, setReady] = useState(false)
  useEffect(() => {
    let alive = true
    const load = () =>
      void C.sessionStore.get().then((next) => {
        if (!alive) return
        setSession(next)
        setReady(true)
      })
    load()
    const unsubscribe = C.sessionStore.subscribe(load)
    return () => {
      alive = false
      unsubscribe()
    }
  }, [])
  const logout = async () => {
    await C.authService.logout()
    client.clear()
  }
  return { session, isReady, isAuthenticated: !!session, isAdmin: !!session?.roles.includes('admin'), logout }
}

// Her mutation: hata -> toast, başarı -> ilgili anahtarları geçersiz kıl.
const useApiMutation = <V, R>(fn: (vars: V) => Promise<R>, invalidate: QueryKey[] = [], successKey?: string) => {
  const client = useQueryClient()
  return useMutation({
    mutationFn: fn,
    onSuccess: async () => {
      if (successKey) C.toastEmitter.emit({ tone: 'success', key: successKey })
      await Promise.all(invalidate.map((queryKey) => client.invalidateQueries({ queryKey })))
    },
    onError: (error) => C.toastEmitter.emit({ tone: 'error', ...C.getApiErrorMessage(error) }),
  })
}

// ---- auth
export const useLoginMutation = () => useApiMutation(C.authService.login, [queryKeys.cart, queryKeys.home])
export const useRegisterMutation = () => useApiMutation(C.authService.register, [], 'feedback.registered')

// ---- katalog
export const useHomeQuery = () => useQuery({ queryKey: queryKeys.home, queryFn: C.catalogService.home })
export const useCurrencyQuery = (tab: C.CurrencyTab, enabled = true) =>
  useQuery({ queryKey: [...queryKeys.products, 'currency', tab], queryFn: () => C.catalogService.currency(tab), enabled })
export const useProductSearchQuery = (params: C.ProductSearchParams, enabled = true) =>
  useQuery({
    queryKey: [...queryKeys.products, 'search', params],
    queryFn: () => C.catalogService.search(params),
    placeholderData: keepPreviousData,
    enabled,
  })

// ---- sepet & sipariş
export const useCartQuery = (enabled = true) => useQuery({ queryKey: queryKeys.cart, queryFn: C.cartService.get, enabled })
const useCartMutation = <V,>(fn: (vars: V) => Promise<C.Cart>, successKey?: string) => {
  const client = useQueryClient()
  const mutation = useApiMutation(async (vars: V) => {
    const cart = await fn(vars)
    client.setQueryData(queryKeys.cart, cart)
    return cart
  }, [queryKeys.home], successKey)
  return mutation
}
export const useAddToCartMutation = () => useCartMutation(C.cartService.add, 'feedback.addedToCart')
export const useUpdateCartMutation = () =>
  useCartMutation(({ productId, quantity }: C.AddCartItemRequest) => C.cartService.update(productId, { quantity }))
export const useRemoveCartMutation = () => useCartMutation(C.cartService.remove)
export const useApplyCouponMutation = () => useCartMutation(C.cartService.applyCoupon, 'feedback.couponApplied')
export const useInitializePaymentMutation = () =>
  useApiMutation(({ body, key }: { body: C.InitializePaymentRequest; key: string }) =>
    C.orderService.initializePayment(body, key))
export const useOrderQuery = (orderNumber: string) =>
  useQuery({
    queryKey: [...queryKeys.order, orderNumber],
    queryFn: () => C.orderService.get(orderNumber),
    enabled: !!orderNumber,
    refetchInterval: (query) => (query.state.data?.paymentStatus === 'pending' ? 3000 : false),
  })

// ---- davet & topluluk
export const useReferralQuery = (enabled: boolean) =>
  useQuery({ queryKey: queryKeys.referral, queryFn: C.socialService.referralSummary, enabled })
export const useClaimReferralMutation = () =>
  useApiMutation(C.socialService.claimReferral, [queryKeys.referral], 'referralPage.match.success')
export const useCommunityQuery = (page: number) =>
  useQuery({ queryKey: [...queryKeys.community, page], queryFn: () => C.socialService.requests(page), placeholderData: keepPreviousData })
export const useCreateRequestMutation = () =>
  useApiMutation(C.socialService.createRequest, [queryKeys.community], 'communityPage.form.successMessage')
export const useHelpMutation = () =>
  useApiMutation(
    ({ id, quantityGiven }: { id: string; quantityGiven: number }) => C.socialService.help(id, { quantityGiven }),
    [queryKeys.community, queryKeys.barn], 'feedback.helpSent')

// ---- otomasyon
export const useBarnQuery = (enabled: boolean) =>
  useQuery({ queryKey: queryKeys.barn, queryFn: C.automationService.barn, enabled })
export const useSyncBarnMutation = () =>
  useApiMutation(C.automationService.syncBarn, [queryKeys.barn, queryKeys.order, queryKeys.desktop], 'automationBarnSyncPage.status.queued')
export const useFactoriesQuery = (enabled: boolean) =>
  useQuery({ queryKey: queryKeys.factories, queryFn: C.automationService.factories, enabled })
export const useFactoryQuery = (code: string, enabled: boolean) =>
  useQuery({
    queryKey: [...queryKeys.factories, code],
    queryFn: () => C.automationService.factory(code),
    enabled: enabled && !!code,
    refetchInterval: 10_000,
  })
export const useQueueMutation = (code: string) =>
  useApiMutation((body: C.QueueRequest) => C.automationService.queue(code, body), [queryKeys.factories], 'feedback.queued')
export const useCollectMutation = (code: string) =>
  useApiMutation((_: void) => C.automationService.collect(code), [queryKeys.factories, queryKeys.barn], 'feedback.collected')
export const useFarmingMutation = () => useApiMutation(C.automationService.farming, [], 'feedback.saved')
export const useLogisticsMutation = () => useApiMutation(C.automationService.logistics, [], 'feedback.saved')
export const useDesktopBootstrapQuery = (enabled: boolean) =>
  useQuery({ queryKey: queryKeys.desktop, queryFn: C.automationService.desktopBootstrap, enabled })

// ---- içerik
export const useWikiMenusQuery = (lang: string) =>
  useQuery({ queryKey: [...queryKeys.wiki, 'menus', lang], queryFn: () => C.contentService.wikiMenus(lang) })
export const useWikiEntriesQuery = (params: { menuSlug?: string; lang: string; q?: string }) =>
  useQuery({ queryKey: [...queryKeys.wiki, 'entries', params], queryFn: () => C.contentService.wikiEntries(params), placeholderData: keepPreviousData })
export const useWikiEntryQuery = (slug: string, lang: string) =>
  useQuery({ queryKey: [...queryKeys.wiki, 'entry', slug, lang], queryFn: () => C.contentService.wikiEntry(slug, lang), enabled: !!slug })
export const useCookiePreferencesMutation = () => useApiMutation(C.contentService.cookiePreferences, [], 'cookieConsentPage.savedNotice')
export const useDesktopReleaseQuery = () =>
  useQuery({ queryKey: ['release'], queryFn: C.contentService.desktopRelease })
export const useWaitlistMutation = () => useApiMutation(C.contentService.waitlist, [], 'feedback.saved')

// ---- admin
const adminKey = (name: string, arg = '') => [...queryKeys.admin, name, arg]
export const useAdminCategoriesQuery = (search: string, enabled: boolean) =>
  useQuery({ queryKey: adminKey('categories', search), queryFn: () => C.adminService.categories(search), enabled })
export const useCreateCategoryMutation = () => useApiMutation(C.adminService.createCategory, [queryKeys.admin, queryKeys.home], 'feedback.saved')
export const useToggleCategoryMutation = () => useApiMutation(C.adminService.toggleCategory, [queryKeys.admin, queryKeys.home])
export const useAdminProductsQuery = (enabled: boolean) =>
  useQuery({ queryKey: adminKey('products'), queryFn: () => C.adminService.products(), enabled })
export const useCreateProductMutation = () => useApiMutation(C.adminService.createProduct, [queryKeys.admin, queryKeys.products], 'feedback.saved')
export const useUpdateProductMutation = () =>
  useApiMutation(({ id, body }: { id: string; body: Partial<C.ProductInput> }) => C.adminService.updateProduct(id, body),
    [queryKeys.admin, queryKeys.products], 'feedback.saved')
export const useBulkProductsMutation = () => useApiMutation(C.adminService.bulkProducts, [queryKeys.admin, queryKeys.products])
export const useAdminCouponsQuery = (search: string, enabled: boolean) =>
  useQuery({ queryKey: adminKey('coupons', search), queryFn: () => C.adminService.coupons(search), enabled })
export const useCreateCouponMutation = () => useApiMutation(C.adminService.createCoupon, [queryKeys.admin], 'feedback.saved')
export const useCouponStatusMutation = () =>
  useApiMutation(({ id, action }: { id: string; action: C.CouponAction }) => C.adminService.couponStatus(id, action), [queryKeys.admin])
export const useAdminWikiMenusQuery = (enabled: boolean) =>
  useQuery({ queryKey: adminKey('wikiMenus'), queryFn: C.adminService.wikiMenus, enabled })
export const useAdminWikiEntriesQuery = (enabled: boolean) =>
  useQuery({ queryKey: adminKey('wikiEntries'), queryFn: () => C.adminService.wikiEntries(), enabled })
export const useSaveWikiMenuMutation = () =>
  useApiMutation(({ id, body }: { id?: string; body: C.WikiMenuInput }) =>
    id ? C.adminService.updateWikiMenu(id, body) : C.adminService.createWikiMenu(body),
    [queryKeys.admin, queryKeys.wiki], 'adminWikiPage.savedNotice')
export const useSaveWikiEntryMutation = () =>
  useApiMutation(({ id, body }: { id?: string; body: C.WikiEntryInput }) =>
    id ? C.adminService.updateWikiEntry(id, body) : C.adminService.createWikiEntry(body),
    [queryKeys.admin, queryKeys.wiki], 'adminWikiPage.savedNotice')
```

**File:** `packages/ui/package.json`

```json
{
  "name": "@my/ui",
  "version": "0.0.0",
  "private": true, "main": "src/index.ts",
  "dependencies": { "@my/core": "*", "@my/query": "*", "tamagui": "3.3.3", "@tamagui/lucide-icons-2": "3.0.0-beta.1398.1", "react-native-svg": "*", "react-hook-form": "^7", "react-i18next": "*" }
}
```

**File:** `packages/ui/src/components/common/feedback.tsx`

```tsx
'use client'
import { getApiErrorMessage, toastEmitter, type Toast } from '@my/core'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Spinner, Text, XStack, YStack } from 'tamagui'
import { ActionButton, Icon } from '../primitives'

export const ToastHost = () => {
  const { t } = useTranslation()
  const [toast, setToast] = useState<Toast | null>(null)
  useEffect(() => toastEmitter.subscribe(setToast), [])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 5000)
    return () => clearTimeout(timer)
  }, [toast])
  if (!toast) return null
  return (
    <XStack
      position="absolute" bottom={16} right={16} left={16} zIndex={100} padding="3" gap="2" borderRadius="4"
      theme={toast.tone === 'error' ? 'red' : toast.tone === 'success' ? 'green' : 'blue'}
      backgroundColor="color3" alignItems="center" justifyContent="space-between" role="alert"
    >
      <Text flex={1}>{t(toast.key, { ...toast.params })}</Text>
      <XStack onPress={() => setToast(null)} padding="2"><Icon name="x" /></XStack>
    </XStack>
  )
}

interface QueryLike { isLoading: boolean; isError: boolean; error: unknown; refetch: () => unknown }

// Tüm API ekranlarında ortak loading / error(+retry) / empty / success akışı.
export const QueryState = ({ query, isEmpty, emptyKey = 'states.empty', children }: {
  query: QueryLike; isEmpty?: boolean; emptyKey?: string; children: React.ReactNode
}) => {
  const { t } = useTranslation()
  if (query.isLoading) return <Spinner size="large" />
  if (query.isError) {
    const { key, params } = getApiErrorMessage(query.error)
    return (
      <YStack gap="3" alignItems="center" padding="4">
        <Text role="alert">{t(key, { ...params })}</Text>
        <ActionButton label={t('states.retry')} variant="outline" icon={<Icon name="refresh" />} onPress={() => void query.refetch()} />
      </YStack>
    )
  }
  if (isEmpty) return <Text textAlign="center" padding="4" color="color10">{t(emptyKey)}</Text>
  return <>{children}</>
}

export const ConfirmBox = ({ message, onConfirm, onCancel, loading }: { message: string; onConfirm: () => void; onCancel: () => void; loading?: boolean }) => {
  const { t } = useTranslation()
  return (
    <YStack gap="3" padding="3" borderWidth={1} borderColor="borderColor" borderRadius="4" role="alertdialog">
      <Text>{message}</Text>
      <XStack gap="2">
        <ActionButton label={t('actionSheet.cancel')} variant="outline" onPress={onCancel} />
        <ActionButton label={t('states.confirm')} variant="danger" loading={loading} onPress={onConfirm} />
      </XStack>
    </YStack>
  )
}
```

**File:** `packages/ui/src/components/common/forms.tsx`

```tsx
'use client'
import { Controller, FormProvider, useFormContext, type FieldValues, type RegisterOptions, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Input, Switch, Text, TextArea, XStack, YStack } from 'tamagui'

export const LeFormProvider = <T extends FieldValues>({ methods, children }: { methods: UseFormReturn<T>; children: React.ReactNode }) => (
  <FormProvider {...methods}>
    <YStack gap="3">{children}</YStack>
  </FormProvider>
)

interface FieldProps {
  name: string
  label: string
  rules?: RegisterOptions
  placeholder?: string
  secureTextEntry?: boolean
  multiline?: boolean
  numeric?: boolean
  onSubmitEditing?: () => void
}

export const LeTextInput = ({ name, label, rules, numeric, multiline, ...rest }: FieldProps) => {
  const { control } = useFormContext()
  const { t } = useTranslation()
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field, fieldState }) => {
        const common = {
          value: String(field.value ?? ''),
          onChangeText: field.onChange,
          onBlur: field.onBlur,
          placeholder: rest.placeholder,
          'aria-label': label,
          autoCapitalize: 'none' as const,
          borderColor: fieldState.error ? ('red9' as const) : ('borderColor' as const),
        }
        return (
          <YStack gap="1">
            <Text fontSize={13} fontWeight="600">{label}</Text>
            {multiline ? (
              <TextArea {...common} minHeight={140} />
            ) : (
              <Input {...common} secureTextEntry={rest.secureTextEntry} inputMode={numeric ? 'decimal' : undefined} onSubmitEditing={rest.onSubmitEditing} />
            )}
            {fieldState.error?.message ? <Text fontSize={12} color="red10">{t(fieldState.error.message)}</Text> : null}
          </YStack>
        )
      }}
    />
  )
}

export const SwitchRow = ({ label, checked, onChange, disabled }: { label: string; checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }) => (
  <XStack justifyContent="space-between" alignItems="center" gap="3">
    <Text>{label}</Text>
    <Switch checked={checked} onCheckedChange={onChange} disabled={disabled} aria-label={label} backgroundColor={checked ? 'green8' : 'color5'}>
      <Switch.Thumb />
    </Switch>
  </XStack>
)
```

**File:** `packages/ui/src/components/layout/AppLayout.tsx`

```tsx
'use client'
import { ADMIN_LINKS, AUTOMATION_LINKS, NAV_LINKS } from '@my/core'
import { useCartQuery, useSession } from '@my/query'
import { useTranslation } from 'react-i18next'
import { ScrollView, Text, XStack, YStack } from 'tamagui'
import { ActionButton, Icon, LeLink, useCurrentPath } from '../primitives'
import { ToastHost } from '../common/feedback'

export type LayoutVariant = 'default' | 'admin' | 'automation' | 'landing' | 'auth'

const LinkRow = ({ links }: { links: ReadonlyArray<{ href: string; labelKey: string }> }) => {
  const { t } = useTranslation()
  const path = useCurrentPath()
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} flexGrow={0}>
      <XStack gap="4" paddingHorizontal="4" paddingVertical="2">
        {links.map((link) => (
          <LeLink key={link.href} href={link.href}>
            <Text fontSize={13} fontWeight={path === link.href ? '700' : '400'} color={path === link.href ? 'green10' : 'color'}>
              {t(link.labelKey)}
            </Text>
          </LeLink>
        ))}
      </XStack>
    </ScrollView>
  )
}

const Header = ({ variant }: { variant: LayoutVariant }) => {
  const { t } = useTranslation()
  const { session, isAuthenticated, isAdmin, logout } = useSession()
  const cart = useCartQuery(isAuthenticated && variant !== 'landing')
  const count = cart.data?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0
  return (
    <YStack borderBottomWidth={1} borderColor="borderColor">
      <XStack padding="3" gap="3" alignItems="center" justifyContent="space-between" flexWrap="wrap">
        <LeLink href={variant === 'landing' ? '/' : '/home'}>
          <Text fontSize={16} fontWeight="700">{t('header.brandName')}</Text>
        </LeLink>
        <XStack gap="2" alignItems="center">
          {variant !== 'landing' ? (
            <>
              <LeLink href="/search"><ActionButton variant="outline" label={t('searchPage.nav.search')} icon={<Icon name="search" />} /></LeLink>
              <LeLink href="/cart"><ActionButton variant="outline" label={t('header.cartButton', { count })} icon={<Icon name="cart" />} /></LeLink>
            </>
          ) : (
            <LeLink href="/home"><ActionButton variant="outline" label={t('promoLandingPage.nav.home')} /></LeLink>
          )}
          {isAuthenticated ? (
            <>
              <Text fontSize={13}>{session?.villageId}</Text>
              <ActionButton variant="outline" label={t('auth.signOut')} onPress={() => void logout()} />
            </>
          ) : (
            <LeLink href="/login"><ActionButton label={t('auth.signIn')} /></LeLink>
          )}
        </XStack>
      </XStack>
      {variant !== 'landing' ? <LinkRow links={NAV_LINKS} /> : null}
      {variant === 'admin' && isAdmin ? <LinkRow links={ADMIN_LINKS} /> : null}
      {variant === 'automation' ? <LinkRow links={AUTOMATION_LINKS} /> : null}
    </YStack>
  )
}

const FOOTER_LINKS = [
  { href: '/green-cash-gold', labelKey: 'footer.links.tcashCoins' },
  { href: '/wiki', labelKey: 'footer.links.townshipWiki' },
  { href: '/legal', labelKey: 'footer.links.privacyPolicy' },
  { href: '/legal', labelKey: 'footer.links.distanceSales' },
] as const

const Footer = () => {
  const { t } = useTranslation()
  return (
    <YStack padding="4" gap="2" backgroundColor="color2">
      <Text fontWeight="700">{t('footer.brandName')}</Text>
      <Text fontSize={12}>{t('footer.tagline')}</Text>
      <XStack flexWrap="wrap" gap="4">
        {FOOTER_LINKS.map((link) => (
          <LeLink key={link.labelKey} href={link.href}><Text fontSize={12}>{t(link.labelKey)}</Text></LeLink>
        ))}
      </XStack>
    </YStack>
  )
}

export const AppLayout = ({ variant = 'default', children }: { variant?: LayoutVariant; children: React.ReactNode }) => (
  <YStack flex={1} minHeight="100%" backgroundColor="background">
    {variant !== 'auth' ? <Header variant={variant} /> : null}
    <ScrollView flex={1} keyboardShouldPersistTaps="handled">
      <YStack width="100%" maxWidth={1100} alignSelf="center" padding="4" gap="4">{children}</YStack>
      {variant === 'default' || variant === 'landing' ? <Footer /> : null}
    </ScrollView>
    <ToastHost />
  </YStack>
)
```

**File:** `packages/ui/src/components/primitives/Icon.tsx`

```tsx
'use client'
import {
  AlertCircle, ArrowRight, CheckCircle2, Home, Minus, Package, Plus, RefreshCw, Search, Settings,
  ShoppingCart, Trash2, Warehouse, X,
} from '@tamagui/lucide-icons-2'

const registry = {
  'alert-circle': AlertCircle, 'arrow-right': ArrowRight, 'check-circle': CheckCircle2, home: Home,
  minus: Minus, package: Package, plus: Plus, refresh: RefreshCw, search: Search, settings: Settings,
  cart: ShoppingCart, trash: Trash2, warehouse: Warehouse, x: X,
}
export type IconName = keyof typeof registry
export interface IconProps { name: IconName; size?: number; color?: string; strokeWidth?: number }

export const Icon = ({ name, size = 16, color = 'color', strokeWidth }: IconProps) => {
  const Glyph = registry[name]
  return <Glyph size={size} color={color as never} strokeWidth={strokeWidth} />
}
```

**File:** `packages/ui/src/components/primitives/LeLink.native.tsx`

```tsx
import { Link } from 'expo-router'
import type { ReactNode } from 'react'
import { View } from 'react-native'

export const LeLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href as never} asChild>
    <View accessibilityRole="link">{children}</View>
  </Link>
)
```

**File:** `packages/ui/src/components/primitives/LeLink.tsx`

```tsx
'use client'
import Link from 'next/link'
import type { ReactNode } from 'react'

export const LeLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} style={{ textDecoration: 'none', color: 'inherit' }}>{children}</Link>
)
```

**File:** `packages/ui/src/components/primitives/index.tsx`

```tsx
'use client'
import { useTranslation } from 'react-i18next'
import { Button, Card, Input, Spinner, Text, XStack, YStack } from 'tamagui'
import { Icon } from './Icon'

export * from './Icon'
export * from './LeLink'
export * from './navigation'

export const Title = ({ children, sub }: { children: string; sub?: string }) => (
  <YStack gap="1">
    <Text fontSize={24} fontWeight="700" color="color" role="heading">{children}</Text>
    {sub ? <Text fontSize={14} color="color10">{sub}</Text> : null}
  </YStack>
)

export const Panel = ({ children }: { children: React.ReactNode }) => (
  <Card borderWidth={1} borderColor="borderColor" padding="4" gap="3">{children}</Card>
)

export const Badge = ({ label }: { label: string }) => (
  <XStack backgroundColor="color3" borderRadius={999} paddingHorizontal="2" paddingVertical="1" alignSelf="flex-start">
    <Text fontSize={12} fontWeight="600">{label}</Text>
  </XStack>
)

export const ActionButton = ({
  label, onPress, loading, disabled, icon, variant = 'primary',
}: {
  label: string; onPress?: () => void; loading?: boolean; disabled?: boolean
  icon?: React.ReactElement; variant?: 'primary' | 'outline' | 'danger'
}) => (
  <Button
    onPress={onPress}
    disabled={loading || disabled}
    opacity={loading || disabled ? 0.5 : 1}
    theme={variant === 'primary' ? 'green' : variant === 'danger' ? 'red' : undefined}
    borderWidth={1}
    borderColor="borderColor"
    icon={loading ? <Spinner /> : icon}
  >
    <Button.Text>{label}</Button.Text>
  </Button>
)

export const Chips = <T extends string>({
  options, value, onChange,
}: { options: ReadonlyArray<{ value: T; label: string }>; value: T; onChange: (next: T) => void }) => (
  <XStack flexWrap="wrap" gap="2">
    {options.map((option) => (
      <ActionButton
        key={option.value}
        label={option.label}
        variant={option.value === value ? 'primary' : 'outline'}
        onPress={() => onChange(option.value)}
      />
    ))}
  </XStack>
)

export const Stepper = ({
  value, min = 1, max = 99, disabled, onChange,
}: { value: number; min?: number; max?: number; disabled?: boolean; onChange: (next: number) => void }) => (
  <XStack alignItems="center" gap="2">
    <Button disabled={disabled || value <= min} onPress={() => onChange(value - 1)} aria-label="-" icon={<Icon name="minus" />} />
    <Text minWidth={28} textAlign="center">{value}</Text>
    <Button disabled={disabled || value >= max} onPress={() => onChange(value + 1)} aria-label="+" icon={<Icon name="plus" />} />
  </XStack>
)

export const SearchInput = ({ value, onChangeText, placeholder }: { value: string; onChangeText: (v: string) => void; placeholder?: string }) => {
  const { t } = useTranslation()
  return <Input value={value} onChangeText={onChangeText} placeholder={placeholder ?? t('inputField.defaultPlaceholder')} />
}

export const Table = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <YStack borderWidth={1} borderColor="borderColor" borderRadius="3" overflow="scroll">
    {[head, ...rows].map((row, r) => (
      <XStack key={r} backgroundColor={r === 0 ? 'color3' : 'transparent'}>
        {head.map((_, c) => (
          <Text key={c} width={160} padding="2" fontSize={13} fontWeight={r === 0 ? '700' : '400'}>{row[c] ?? ''}</Text>
        ))}
      </XStack>
    ))}
  </YStack>
)
```

**File:** `packages/ui/src/components/primitives/navigation.native.ts`

```ts
import { usePathname, useRouter } from 'expo-router'
import { Linking } from 'react-native'

export const useNavigate = () => {
  const router = useRouter()
  return { push: (href: string) => router.push(href as never), replace: (href: string) => router.replace(href as never) }
}
export const useCurrentPath = () => usePathname()
export const openExternal = (url: string) => void Linking.openURL(url)
```

**File:** `packages/ui/src/components/primitives/navigation.ts`

```ts
'use client'
import { usePathname, useRouter } from 'next/navigation'

export const useNavigate = () => {
  const router = useRouter()
  return { push: (href: string) => router.push(href), replace: (href: string) => router.replace(href) }
}
export const useCurrentPath = () => usePathname() ?? '/'
export const openExternal = (url: string) => {
  window.location.assign(url)
}
```

**File:** `packages/ui/src/index.ts`

```ts
export * from 'tamagui'
export * from './components/primitives'
export * from './components/common/forms'
export * from './components/common/feedback'
export * from './components/layout/AppLayout'
```

**File:** `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022", "module": "ESNext", "moduleResolution": "bundler", "jsx": "react-jsx", "strict": true,
    "skipLibCheck": true, "resolveJsonModule": true, "noUnusedLocals": true, "noUnusedParameters": false,
    "lib": ["ES2022", "DOM"], "baseUrl": ".",
    "paths": {
      "@my/core": ["packages/core/src"], "@my/core/*": ["packages/core/*"], "@my/query": ["packages/query/src"],
      "@my/ui": ["packages/ui/src"], "@my/config/*": ["packages/config/*"], "app/*": ["packages/app/*"]
    }
  },
  "include": ["apps/*/app", "packages/*/src", "packages/app"]
}
```

**File:** `tsconfig.native.json`

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": { "moduleSuffixes": [".native", ""] },
  "include": ["apps/expo/app", "packages/*/src", "packages/app"]
}
```
