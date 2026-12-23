'use client'

import { useEffect, useState } from 'react'
import { Button, H2, H3, Paragraph, Separator, Switch, Text, XStack, YStack, ScrollView } from '@my/ui'
import { Cookie, ShieldCheck } from '@tamagui/lucide-icons'
import { SiteFooter } from 'app/features/site-footer'

const COOKIE_PREF_KEY = 'township-cookie-prefs'

type Prefs = { necessary: true; analytics: boolean; marketing: boolean }

const DEFAULT_PREFS: Prefs = { necessary: true, analytics: false, marketing: false }

export default function Page() {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(COOKIE_PREF_KEY)
      if (raw) setPrefs({ ...DEFAULT_PREFS, ...JSON.parse(raw), necessary: true })
    } catch {
      // ignore
    }
  }, [])

  const save = (next: Prefs) => {
    setPrefs(next)
    localStorage.setItem(COOKIE_PREF_KEY, JSON.stringify(next))
    setSaved(true)
    setTimeout(() => setSaved(false), 1800)
  }

  return (
    <YStack flex={1} bg="$background" minHeight="100vh">
      <ScrollView flex={1} contentContainerStyle={{ flexGrow: 1 }}>
        <YStack flex={1}>
          <YStack bg="$color2" borderBottomWidth={1} borderBottomColor="$color5">
            <YStack maxWidth={980} width="100%" alignSelf="center" px="$4" py="$6" gap="$2" $sm={{ px: '$6', py: '$7' }}>
              <Text fontSize={12} fontWeight="700" color="$green10" letterSpacing={0.5}>
                YASAL BİLGİLENDİRME
              </Text>
              <H2 fontFamily="$heading" size="$9" color="$color12">
                Çerez Ayarları
              </H2>
              <Paragraph color="$color11" maxWidth={760}>
                Hangi çerezlerin kullanılacağını buradan yönetebilirsiniz. Zorunlu çerezler sitenin güvenli ve düzgün
                çalışması için gereklidir ve kapatılamaz.
              </Paragraph>
            </YStack>
          </YStack>

          <YStack maxWidth={980} width="100%" alignSelf="center" px="$4" py="$6" gap="$4" $sm={{ px: '$6' }}>
            <YStack bg="$background" borderWidth={1} borderColor="$color5" borderRadius="$6" p="$4" gap="$4" $sm={{ p: '$5' }}>
              <PrefRow
                icon={<ShieldCheck size={20} color="$green10" />}
                title="Zorunlu Çerezler"
                description="Oturum, güvenlik, ödeme adımları ve temel site işlevleri için gereklidir."
                value={true}
                disabled
                onChange={() => {}}
              />
              <Separator borderColor="$color5" />
              <PrefRow
                icon={<Cookie size={20} color="$green10" />}
                title="Analitik Çerezler"
                description="Site performansını ve kullanım deneyimini ölçmemize yardımcı olur."
                value={prefs.analytics}
                onChange={(v) => save({ ...prefs, analytics: v })}
              />
              <Separator borderColor="$color5" />
              <PrefRow
                icon={<Cookie size={20} color="$green10" />}
                title="Pazarlama Çerezleri"
                description="Kampanya ve içeriklerin ilgi alanınıza göre gösterilmesine yardımcı olabilir."
                value={prefs.marketing}
                onChange={(v) => save({ ...prefs, marketing: v })}
              />
            </YStack>

            <XStack gap="$3" flexWrap="wrap" items="center">
              <Button bg="$green9" borderRadius="$10" onPress={() => save({ necessary: true, analytics: true, marketing: true })}>
                <Text color="white" fontWeight="700">Tümünü kabul et</Text>
              </Button>
              <Button bg="$color3" borderWidth={1} borderColor="$color5" borderRadius="$10" onPress={() => save(DEFAULT_PREFS)}>
                <Text color="$color11" fontWeight="700">Yalnızca zorunlu</Text>
              </Button>
              {saved ? <Text color="$green10" fontSize={13} fontWeight="700">Tercihler kaydedildi.</Text> : null}
            </XStack>

            <XStack bg="$color2" borderWidth={1} borderColor="$color5" borderRadius="$5" p="$4">
              <Text fontSize={13} color="$color10">
                Tercihleriniz bu tarayıcıda saklanır. Tarayıcı verilerini temizlerseniz ayarlar sıfırlanabilir.
              </Text>
            </XStack>
          </YStack>

          <YStack flex={1} />
          <SiteFooter />
        </YStack>
      </ScrollView>
    </YStack>
  )
}

function PrefRow({
  icon,
  title,
  description,
  value,
  disabled,
  onChange,
}: {
  icon: any
  title: string
  description: string
  value: boolean
  disabled?: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <XStack justify="space-between" items="center" gap="$4" flexWrap="wrap">
      <XStack gap="$3" items="flex-start" flex={1} minWidth={260}>
        <YStack width={40} height={40} borderRadius="$4" bg="$color3" items="center" justify="center">
          {icon}
        </YStack>
        <YStack gap="$1" flex={1}>
          <H3 fontFamily="$heading" size="$5" color="$color12">{title}</H3>
          <Paragraph size="$2" color="$color11">{description}</Paragraph>
          {disabled ? <Text fontSize={11} color="$color10">Her zaman aktif</Text> : null}
        </YStack>
      </XStack>
      <Switch
        size="$3"
        checked={value}
        onCheckedChange={onChange}
        disabled={disabled}
        opacity={disabled ? 0.6 : 1}
      >
        <Switch.Thumb />
      </Switch>
    </XStack>
  )
}
