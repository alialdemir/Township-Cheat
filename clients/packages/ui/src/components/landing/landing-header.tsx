'use client'

import { Core, Image } from '@my/ui'
import { NAV } from './content'
import type { GoToProps } from './types'
import { useRouter } from 'solito/navigation'

const Logo = () => {
  const router = useRouter()

  return (
    <Core.Pressable onPress={() => router.push('/')}>
      <Core.XStack className="items-center gap-[10px] shrink">
        <Image
          src="/icons/logo.png"
          width={40}
          height={40}
          alt="Township Market"
        />
        <Core.YStack className="shrink">
          <Core.T
            v="title-lg"
            className="leading-[18px]"
          >
            TOWNSHIP MARKET
          </Core.T>
          <Core.T
            v="label-sm"
            className="text-on-surface-variant"
          >
            Oyun İçi Mağaza
          </Core.T>
        </Core.YStack>
      </Core.XStack>
    </Core.Pressable>
  )
}

const NavLink = ({
  label,
  onPress,
  active,
}: { label: string; onPress?: () => void; active?: boolean }) => (
  <Core.Pressable onPress={onPress}>
    <Core.T
      v="label-md"
      className={`${active ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}
    >
      {label}
    </Core.T>
  </Core.Pressable>
)

const HeaderDownload = ({ onPress }: { onPress: () => void }) => (
  <>
    <Core.View className="sm:hidden">
      <Core.Button
        icon="download"
        size="sm"
        onPress={onPress}
      >
        İndir
      </Core.Button>
    </Core.View>
    <Core.View className="hidden sm:flex">
      <Core.Button
        icon="download"
        size="sm"
        onPress={onPress}
      >
        Ücretsiz İndir
      </Core.Button>
    </Core.View>
  </>
)

export const LandingHeader = ({ goTo }: GoToProps) => {
  const router = useRouter()

  return (
    <Core.View
      className="w-full bg-surface border-b border-outline-variant px-page-margin py-[14px]"
      style={{ position: 'sticky', top: 0, zIndex: 30 }}
    >
      <Core.XStack className="w-full max-w-[1232px] mx-auto items-center justify-between gap-3">
        <Logo />
        <Core.XStack className="hidden lg:flex gap-4 xl:gap-6">
          {NAV.map(([label, key]) => (
            <NavLink
              key={key}
              label={label}
              onPress={() => goTo(key)}
            />
          ))}
          <NavLink
            label="Mağaza Vitrin"
            active

            onPress={() => router.push('home')}
          />
        </Core.XStack>
        <HeaderDownload onPress={() => goTo('download')} />
      </Core.XStack>
    </Core.View>
  )
}