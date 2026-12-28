'use client'

import { Core } from '@my/ui'
import { useRouter } from 'solito/navigation'
import { FOOTER } from './content'

const LINK_HREF: Record<string, string> = {
  Home: '/home',
  'T-Cash & Gold Packages': '/tcash-coins',
  'Automation & Barn': '/automation/barn',
  'Desktop App Interface': '/desktop-app',
  'About Us': '/legal',
  'Distance Sales Agreement': '/legal',
  'Pre-disclosure Form': '/legal',
  'Privacy Agreement': '/legal',
  'Delivery and Return Terms': '/legal',
  'Cookie Policy': '/legal',
  'Cookie Settings': '/legal',
}

const FooterColumn = ({ title, links }: { title: string; links: string[] }) => {
  const router = useRouter()

  return (
    <Core.YStack className="w-full md:flex-1 gap-2">
      <Core.T v="label-md">{title}</Core.T>
      {links.map((link) => (
        <Core.Pressable
          key={link}
          className="self-start"
          onPress={() => router.push(LINK_HREF[link] ?? '/')}
        >
          <Core.T className="text-on-surface-variant">
            {link}
          </Core.T>
        </Core.Pressable>
      ))}
    </Core.YStack>
  )
}

const Payments = () => (
  <Core.YStack className="w-full md:flex-1 gap-2">
    <Core.T v="label-md">SECURE PAYMENT</Core.T>
    <Core.XStack className="gap-2 flex-wrap">
      {['iyzico', 'Visa / Mastercard', 'Troy'].map((name) => (
        <Core.View
          key={name}
          className="rounded-card border border-outline-variant bg-surface-container-low px-3 py-1"
        >
          <Core.T v="label-sm">{name}</Core.T>
        </Core.View>
      ))}
    </Core.XStack>
    <Core.T
      v="label-sm"
      className="text-on-surface-variant"
    >
      Secure payment with 256-Bit SSL & 3D Secure
    </Core.T>
  </Core.YStack>
)

export const Footer = ({
  backgroundClassName = 'bg-surface-container-low',
}: { backgroundClassName?: string }) => (
  <Core.YStack className={`w-full ${backgroundClassName}`}>
    <Core.YStack className="w-full max-w-[1280px] mx-auto px-page-margin py-gutter-xl gap-6 md:flex-row">
      <Core.YStack className="w-full md:flex-1 gap-2">
        <Core.T v="title-lg">Township Market</Core.T>
        <Core.T className="text-on-surface-variant">
          T-Cash, Gold and in-game item platform with app support for Township players.
        </Core.T>
      </Core.YStack>
      {Object.entries(FOOTER).map(([title, links]) => (
        <FooterColumn
          key={title}
          title={title}
          links={links}
        />
      ))}
      <Payments />
    </Core.YStack>
    <Core.View className="border-t border-outline-variant py-3 px-6 items-center">
      <Core.T
        v="label-sm"
        className="text-on-surface-variant text-center"
      >
        © 2026 Township Market — All rights reserved.
      </Core.T>
    </Core.View>
  </Core.YStack>
)
