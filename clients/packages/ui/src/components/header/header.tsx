'use client'

import { useRouter } from 'solito/navigation'
import { Image } from 'tamagui'
import { HeaderActions } from '../mini-cart'
import * as Core from '../core'

const ASSETS = {
  logo: '/icons/c04eb410-c775-50c0-807a-ed941619a48a.png',
  gold: '/icons/9fc02f16-6d1a-5826-adfc-0883f019b468.svg',
  cash: '/icons/4bcaacc8-d34c-5f15-9f81-3ba3240a0604.svg',
}

const NAV_ITEMS = [
  { label: 'Ana Sayfa', href: '/home', icon: 'home' },
  { label: 'T-Cash', href: '/tcash-coins', img: ASSETS.cash },
  { label: 'Altın', href: '/tcash-coins', img: ASSETS.gold },
  {
    label: 'İtem Pazarı',
    href: '/marketplace',
    icon: 'inventory_2',
    iconTone: 'secondary' as const,
  },
  {
    label: 'Otomasyon & Ambar',
    href: '/automation-barn',
    icon: 'precision_manufacturing',
    iconTone: 'primary' as const,
  },
  {
    label: 'Davet Et Kazan',
    href: '/referral',
    icon: 'card_giftcard',
    iconTone: 'primary' as const,
  },
  { label: 'Sosyal & Yardım', href: '/community', icon: 'groups', iconTone: 'info' as const },
  { label: 'Township Wiki', href: '/wiki', icon: 'menu_book', iconTone: 'secondary' as const },
]

export type HeaderProps = { activeHref?: string; cartPreviewDefaultOpen?: boolean }

export function Header({ activeHref = '/home', cartPreviewDefaultOpen = false }: HeaderProps) {
  const router = useRouter()

  return (
    <Core.View className="w-full bg-surface border-b-2 border-on-surface sticky top-0 z-30">
      {/* Row 1: Brand + Global Search + Inline Village Summary Pill + Cart */}
      <Core.View className="max-w-7xl w-full mx-auto px-page-margin py-2.5 flex-row items-center justify-between gap-gutter-md">
        <Core.Pressable
          onPress={() => router.push('/home')}
          className="flex-row items-center gap-2 shrink-0"
        >
          <Image
            src={ASSETS.logo}
            width={36}
            height={36}
            alt="Township Market"
            className="w-9 h-9 object-contain shrink-0"
          />
          <Core.T
            v="title-lg"
            className="font-heading leading-none"
          >
            Township Market
          </Core.T>
        </Core.Pressable>

        <Core.View className="flex-1 max-w-sm hidden md:flex">
          <Core.View className="relative flex-row items-center">
            <Core.View className="absolute left-3 pointer-events-none">
              <Core.Icon
                name="search"
                size={20}
                color="on-surface-variant"
              />
            </Core.View>
            <input
              type="search"
              placeholder="T-Cash, Altın veya İtem ara..."
              aria-label="Ürün veya İtem Ara"
              className="w-full rounded-full bg-surface-container-low border border-outline-variant pl-9 pr-3.5 py-1.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant"
            />
          </Core.View>
        </Core.View>

        <HeaderActions defaultOpen={cartPreviewDefaultOpen} />
      </Core.View>

      {/* Row 2: Slim Category Navigation Bar */}
      {/* biome-ignore lint/a11y/useSemanticElements: Tamagui View */}
      <Core.View
        role="navigation"
        aria-label="Ana Menü"
        className="border-t border-outline-variant bg-surface"
      >
        <Core.View className="max-w-7xl w-full mx-auto px-page-margin py-1.5 flex-row items-center justify-between gap-gutter-md overflow-x-auto">
          <Core.XStack className="items-center gap-2">
            {NAV_ITEMS.map((item) => {
              const active = item.href === activeHref && item.label === 'Ana Sayfa'
              return (
                <Core.Pressable
                  key={item.label}
                  aria-current={active ? 'page' : undefined}
                  onPress={() => router.push(item.href)}
                  className={
                    active
                      ? 'flex-row items-center gap-1.5 px-3 py-1 rounded-full bg-inverse-surface shrink-0'
                      : 'flex-row items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container transition-colors duration-state-change shrink-0'
                  }
                >
                  {item.img ? (
                    <Image
                      src={item.img}
                      alt=""
                      className="w-4 h-4 shrink-0 object-contain"
                    />
                  ) : (
                    <Core.Icon
                      name={item.icon ?? 'circle'}
                      size={20}
                      color={
                        active ? 'inverse-on-surface' : (item.iconTone ?? 'on-surface-variant')
                      }
                    />
                  )}
                  <Core.T
                    v="label-sm"
                    tone={active ? 'inverse-on-surface' : 'on-surface'}
                  >
                    {item.label}
                  </Core.T>
                </Core.Pressable>
              )
            })}
          </Core.XStack>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
