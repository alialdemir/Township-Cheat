'use client'

import { useEffect, useState } from 'react'
import { Anchor, Paragraph, Separator, Text, XStack, YStack } from '@my/ui'
import { Cookie, Lock, ShieldCheck } from '@tamagui/lucide-icons'

const LEGAL_LINKS = [
  { href: '/hakkimizda', label: 'Hakkımızda' },
  { href: '/mesafeli-satis-sozlesmesi', label: 'Mesafeli Satış Sözleşmesi' },
  { href: '/on-bilgilendirme-formu', label: 'Ön Bilgilendirme Formu' },
  { href: '/gizlilik-sozlesmesi', label: 'Gizlilik Sözleşmesi' },
  { href: '/teslimat-ve-iade', label: 'Teslimat ve İade Şartları' },
  { href: '/cerez-politikasi', label: 'Çerez Politikası' },
  { href: '/cerez-ayarlari', label: 'Çerez Ayarları' },
]

const COOKIE_PREF_KEY = 'township-cookie-prefs'

export function SiteFooter() {
  const [prefs, setPrefs] = useState<{ necessary: true; analytics: boolean; marketing: boolean } | null>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(COOKIE_PREF_KEY)
      if (raw) setPrefs(JSON.parse(raw))
    } catch {
      // ignore
    }
  }, [])

  return (
    <YStack bg="$color2" borderTopWidth={1} borderTopColor="$color5" mt="auto">
      <YStack
        maxWidth={1280}
        width="100%"
        alignSelf="center"
        px="$4"
        py="$6"
        gap="$5"
        $sm={{ px: '$6' }}
      >
        <XStack
          gap="$6"
          flexDirection="column"
          $md={{ flexDirection: 'row', justifyContent: 'space-between' }}
        >
          <YStack gap="$2" maxWidth={420}>
            <XStack items="center" gap="$2" cursor="pointer" onPress={() => (window.location.href = (typeof window !== 'undefined' && localStorage.getItem('township-session')) ? '/store' : '/landing')}>
              <img
                src="/icons/logo.jpeg"
                alt="Township Market"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <YStack>
                <Text fontFamily="$heading" fontSize={20} fontWeight="700" color="$green10">
                  Township Market
                </Text>
                <Text fontSize={12} color="$color10">
                  Township dijital kaynak mağazası
                </Text>
              </YStack>
            </XStack>
            <Paragraph size="$2" color="$color11" lineHeight={22}>
              Township Market, dijital oyun içi kaynakların güvenli ve hızlı şekilde hesabınıza
              tanımlanmasını sağlayan bağımsız bir satış platformudur. Satın alma öncesi ve sonrası
              bilgilendirme metinlerine aşağıdan ulaşabilirsiniz.
            </Paragraph>
            <YStack gap="$1" pt="$1">
              <Text fontSize={12} color="$color10">
                İletişim: townshipmarket@hotmail.com
              </Text>
              <Text fontSize={12} color="$color10">
                Adres: Caferağa Mah. Moda Cad. No: 27/4 Kadıköy / İstanbul
              </Text>
              <Text fontSize={12} color="$color10">
                Çalışma Saatleri: Her gün 09:00 – 23:00
              </Text>
            </YStack>
          </YStack>

          <YStack gap="$3" minWidth={220}>
            <Text fontSize={12} fontWeight="700" color="$color12" letterSpacing={0.5}>
              YASAL
            </Text>
            <YStack gap="$2">
              {LEGAL_LINKS.map((link) => (
                <Anchor
                  key={link.href}
                  href={link.href}
                  fontSize={14}
                  color="$color11"
                  textDecorationLine="none"
                  hoverStyle={{ color: '$green10' }}
                >
                  {link.label}
                </Anchor>
              ))}
            </YStack>
          </YStack>

          <YStack gap="$3" maxWidth={340}>
            <Text fontSize={12} fontWeight="700" color="$color12" letterSpacing={0.5}>
              GÜVENLİ ÖDEME
            </Text>
            <Paragraph size="$2" color="$color11">
              Ödeme altyapısı iyzico güvencesiyle çalışır. Kart bilgileriniz mağazamız sunucularında
              saklanmaz.
            </Paragraph>

            <XStack items="center" gap="$2" flexWrap="wrap">
              <XStack
                bg="white"
                borderWidth={1}
                borderColor="$color5"
                borderRadius="$4"
                px="$2"
                py="$1.5"
                items="center"
              >
                <img
                  src="/iyzico/iyzico-ile-ode-colored.png"
                  alt="iyzico ile öde"
                  style={{ height: 28, width: 'auto', display: 'block' }}
                />
              </XStack>
            </XStack>

            <XStack
              bg="white"
              borderWidth={1}
              borderColor="$color5"
              borderRadius="$4"
              px="$3"
              py="$2"
              items="center"
              alignSelf="flex-start"
            >
              <img
                src="/iyzico/logo-band-colored.png"
                alt="iyzico ödeme altyapısı - Mastercard, Visa, American Express, Troy"
                style={{ height: 26, width: 'auto', display: 'block', maxWidth: '100%' }}
              />
            </XStack>

            <YStack gap="$2" pt="$1">
              <XStack items="center" gap="$2">
                <Lock size={14} color="$green10" />
                <Text fontSize={12} color="$color11">
                  256-bit SSL ile şifreli bağlantı
                </Text>
              </XStack>
              <XStack items="center" gap="$2">
                <ShieldCheck size={14} color="$green10" />
                <Text fontSize={12} color="$color11">
                  3D Secure ile güvenli ödeme
                </Text>
              </XStack>
              <XStack items="center" gap="$2">
                <Cookie size={14} color="$green10" />
                <Text fontSize={12} color="$color11">
                  {prefs
                    ? `Çerez tercihi: ${prefs.analytics ? 'Analitik açık' : 'Analitik kapalı'}`
                    : 'Çerez ayarlarınızı yönetebilirsiniz'}
                </Text>
              </XStack>
            </YStack>
          </YStack>
        </XStack>

        <Separator borderColor="$color5" />

        <XStack justify="space-between" items="center" gap="$3" flexWrap="wrap">
          <Text fontSize={12} color="$color10">
            © {new Date().getFullYear()} Township Market. Tüm hakları saklıdır.
          </Text>
          <Text fontSize={12} color="$color10">
            iyzico ile Öde · Mastercard · Visa · American Express · Troy
          </Text>
        </XStack>
      </YStack>
    </YStack>
  )
}
