'use client'

import { useState } from 'react'
import { YStack, XStack, Text, Anchor, Button } from 'tamagui'
import { PrimaryButton } from '../components'
import { scrollTo } from '../utils'

export const LandingHeader = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false)

  const handleNavigate = (id: string) => {
    setMenuOpen(false)
    scrollTo(id)
  }

  return (
    <YStack
      width="100%"
      backgroundColor={'$background'}
      borderBottomWidth={1}
      borderColor={'$color5'}
      zIndex={100}
    >
      <XStack
        width="100%"
        paddingHorizontal="$12"
        paddingVertical="$3"
        alignItems="center"
        justifyContent="space-between"
      >
        {/* Logo */}
        <XStack alignItems="center" gap="$3">
          <img
            src="/icons/logo.jpeg"
            alt="Township Market"
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              objectFit: 'cover',
            }}
          />
          <Text fontWeight="900" fontSize="$5" color={'$color12'}>
            TOWNSHIP MARKET
          </Text>
        </XStack>

        {/* Desktop Navigation: 768px ve üzeri */}
        <XStack display="none" $md={{ display: 'flex' }} alignItems="center" gap="$4">
          <Anchor href="#nasil-calisir" color={'$color10'}>
            Nasıl Çalışır?
          </Anchor>
          <Anchor href="#baglan" color={'$color10'}>
            Kolay Bağlantı
          </Anchor>
          <Anchor href="#guvenlik" color={'$color10'}>
            Güvenlik
          </Anchor>
          <Anchor href="#sss" color={'$color10'}>
            Yardım
          </Anchor>
          <XStack>
            <PrimaryButton onPress={() => handleNavigate('baglan')}>Hemen başlayın →</PrimaryButton>
          </XStack>
        </XStack>

        {/* Mobile Hamburger: 768px altı */}
        <Button
          display="flex"
          $md={{ display: 'none' }}
          circular
          size="$4"
          backgroundColor={'$color2'}
          borderWidth={1}
          borderColor={'$color5'}
          onPress={() => setMenuOpen(!menuOpen)}
          aria-label="Menüyü aç veya kapat"
        >
          <Text fontSize="$6" color={'$color12'}>
            {menuOpen ? '✕' : '☰'}
          </Text>
        </Button>
      </XStack>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <YStack
          display="flex"
          $md={{ display: 'none' }}
          padding="$4"
          gap="$3"
          borderTopWidth={1}
          borderColor={'$color5'}
          backgroundColor={'$background'}
        >
          {[
            { label: 'Nasıl Çalışır?', id: 'nasil-calisir' },
            { label: 'Kolay Bağlantı', id: 'baglan' },
            { label: 'Güvenlik', id: 'guvenlik' },
            { label: 'Yardım', id: 'sss' },
          ].map((item) => (
            <Anchor
              key={item.id}
              href={`#${item.id}`}
              color={'$color12'}
              paddingVertical="$2"
              onPress={() => setMenuOpen(false)}
            >
              {item.label}
            </Anchor>
          ))}
          <XStack>
            <PrimaryButton onPress={() => handleNavigate('baglan')}>Hemen başlayın →</PrimaryButton>
          </XStack>
        </YStack>
      )}
    </YStack>
  )
}
