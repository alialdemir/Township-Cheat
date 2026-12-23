'use client'

import { useEffect, useMemo, useState } from 'react'
import { SiteFooter } from '../site-footer'
import {
  Button,
  H2,
  H3,
  Paragraph,
  ScrollView,
  Separator,
  Spinner,
  Text,
  useTheme,
  XStack,
  YStack,
} from '@my/ui'
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coins,
  Gift,
  LogOut,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Users,
} from '@tamagui/lucide-icons'
import {
  calculateCustomPrice,
  clearSession,
  fetchCatalog,
  formatNumber,
  formatPrice,
  loadSession,
  savePendingOrder,
  type Catalog,
  type CatalogCategory,
  type SessionInfo,
} from '../../lib/catalog'
import GalleryImage from '@my/ui/src/GalleryImage'

const iconByName: Record<string, any> = {
  Coins,
  Banknote,
  Users,
  Star,
  Sparkles,
  Gift,
  coins: Coins,
  banknote: Banknote,
  users: Users,
  star: Star,
  sparkles: Sparkles,
  gift: Gift,
}

// Tüm renkler themes.ts'ten gelir.
const tone = {
  bg: '$accent3',
  bgSoft: '$accent2',
  border: '$accent5',
  text: '$accent10',
} as const

type Props = {
  onLogout: () => void
  onCheckout: () => void
}

export function StoreScreen({ onLogout, onCheckout }: Props) {
  const theme = useTheme()
  const [catalog, setCatalog] = useState<Catalog | null>(null)
  const [session, setSession] = useState<SessionInfo | null>(null)
  const [activeCategoryId, setActiveCategoryId] = useState<string>('gold')
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null)
  const [selectedMode, setSelectedMode] = useState<'package' | 'custom' | null>(null)
  const [customAmount, setCustomAmount] = useState<number>(1000)
  const [customOpen, setCustomOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    setSession(loadSession())
    let mounted = true
    fetchCatalog()
      .then((data) => {
        if (!mounted) return
        setCatalog(data)
        const first = data.categories[0]
        if (first) {
          setActiveCategoryId(first.id)
          setCustomAmount(first.defaultCustom)
          // preselect popular package for a lively initial state
          const popular =
            first.packages.find((p) => p.badge?.toLowerCase().includes('pop')) || first.packages[2]
          if (popular) {
            setSelectedPackageId(popular.id)
            setSelectedMode('package')
          }
        }
      })
      .catch((e: unknown) => {
        if (mounted) setError(e instanceof Error ? e.message : 'Katalog yüklenemedi')
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(t)
  }, [toast])

  const activeCategory = useMemo(() => {
    return (
      catalog?.categories.find((c) => c.id === activeCategoryId) ?? catalog?.categories[0] ?? null
    )
  }, [catalog, activeCategoryId])

  useEffect(() => {
    if (activeCategory) {
      setCustomAmount(activeCategory.defaultCustom)
    }
  }, [activeCategory?.id])

  const selectedPackage = useMemo(() => {
    if (!activeCategory || selectedMode !== 'package' || !selectedPackageId) return null
    return activeCategory.packages.find((p) => p.id === selectedPackageId) ?? null
  }, [activeCategory, selectedMode, selectedPackageId])

  const customPrice = useMemo(() => {
    if (!activeCategory) return 0
    return calculateCustomPrice(activeCategory, customAmount)
  }, [activeCategory, customAmount])

  const summary = useMemo(() => {
    if (!activeCategory) return null
    if (selectedMode === 'package' && selectedPackage) {
      return {
        title: `${formatNumber(selectedPackage.amount)} ${activeCategory.name} · ${selectedPackage.title}`,
        detail: `Hazır Paket (${selectedPackage.bonus}) · Anında şehir hesabına teslimat`,
        total: selectedPackage.price,
      }
    }
    if (selectedMode === 'custom') {
      return {
        title: `${formatNumber(customAmount)} ${activeCategory.name} · Özel Miktar`,
        detail: 'Kullanıcı tarafından belirlenen özel tutar · Anında teslimat',
        total: customPrice,
      }
    }
    return {
      title: 'Henüz seçim yapılmadı — paket veya özel miktar seçin',
      detail: 'Anında şehir hesabına teslimat',
      total: 0,
    }
  }, [activeCategory, selectedMode, selectedPackage, customAmount, customPrice])

  const onSelectCategory = (id: string) => {
    setActiveCategoryId(id)
    setSelectedMode(null)
    setSelectedPackageId(null)
  }

  const clampAmount = (cat: CatalogCategory, value: number) => {
    const v = Math.round(value / cat.step) * cat.step
    return Math.max(cat.min, Math.min(cat.max, v))
  }

  const changeCustom = (delta: number) => {
    if (!activeCategory) return
    setCustomAmount((prev) => clampAmount(activeCategory, prev + delta))
  }

  const handleGift = (action: {
    categoryId: string
    amount: number
    toast: string
    label: string
  }) => {
    const tag = session?.townTag ?? catalog?.town.tag ?? 'KSP000'
    // simulate sending via API-like action (client side here, uses catalog-driven values)
    setToast(`#${tag} ${action.toast}`)
  }

  const handleConfirm = async () => {
    if (!activeCategory || !summary || summary.total <= 0) return
    if (selectedMode !== 'package' && selectedMode !== 'custom') return
    setConfirming(true)
    try {
      const order =
        selectedMode === 'package' && selectedPackage
          ? {
              categoryId: activeCategory.id,
              categoryName: activeCategory.name,
              icon: activeCategory.icon,
              mode: 'package' as const,
              packageId: selectedPackage.id,
              title: selectedPackage.title,
              amount: selectedPackage.amount,
              bonus: selectedPackage.bonus,
              total: selectedPackage.price,
              detail: `Hazır Paket (${selectedPackage.bonus}) · Anında şehir hesabına teslimat`,
            }
          : {
              categoryId: activeCategory.id,
              categoryName: activeCategory.name,
              icon: activeCategory.icon,
              mode: 'custom' as const,
              title: 'Özel Miktar',
              amount: customAmount,
              bonus: 'Özel tutar',
              total: customPrice,
              detail: 'Kullanıcı tarafından belirlenen özel tutar · Anında teslimat',
            }

      savePendingOrder(order)
      onCheckout()
    } finally {
      setConfirming(false)
    }
  }

  const handleLogout = () => {
    clearSession()
    onLogout()
  }

  if (loading) {
    return (
      <YStack flex={1} minHeight="100vh" items="center" justify="center" bg="$background" gap="$3">
        <Spinner size="large" color="$accent10" />
        <Text color="$color11">Katalog yükleniyor...</Text>
      </YStack>
    )
  }

  if (error || !catalog || !activeCategory) {
    return (
      <YStack
        flex={1}
        minHeight="100vh"
        items="center"
        justify="center"
        bg="$background"
        gap="$3"
        px="$4"
      >
        <Text color="$red10" fontWeight="700">
          Bir sorun oluştu
        </Text>
        <Paragraph color="$color11" text="center">
          {error || 'Katalog verisi bulunamadı.'}
        </Paragraph>
        <Button
          onPress={() => location.reload()}
          bg="$green9"
          hoverStyle={{ bg: '$green10', opacity: 0.95 }}
          borderRadius="$10"
        >
          <Text color="white" fontWeight="700">
            Yeniden dene
          </Text>
        </Button>
      </YStack>
    )
  }

  const townTag = session?.townTag ?? catalog.town.tag
  const townName = session?.townName ?? catalog.town.name
  const townLevel = session?.level ?? catalog.town.level

  return (
    <YStack flex={1} bg="$background" minHeight="100vh">
      {/* Top band */}
      <YStack bg="$color2" borderBottomWidth={1} borderBottomColor="$color5">
        <YStack
          maxWidth={1280}
          width="100%"
          alignSelf="center"
          px="$4"
          py="$4"
          gap="$4"
          $sm={{ px: '$6' }}
        >
          <XStack
            gap="$4"
            items="flex-start"
            justify="space-between"
            flexDirection="column"
            $sm={{ flexDirection: 'row', alignItems: 'center' }}
          >
            <XStack items="center" gap="$3" flex={1}>
              <YStack
                width={52}
                height={52}
                borderRadius="$5"
                bg="$green9"
                items="center"
                justify="center"
                flexShrink={0}
              >
                <Text fontSize={24}>🏡</Text>
              </YStack>
              <YStack gap="$1" flex={1}>
                <XStack items="center" gap="$2" flexWrap="wrap">
                  <H2 fontFamily="$heading" size="$8" color="$accent10" letterSpacing={-0.3}>
                    {catalog.brand.name}
                  </H2>
                  <XStack
                    px="$2"
                    py="$1"
                    borderRadius="$10"
                    bg="$color4"
                    borderWidth={1}
                    borderColor="$color5"
                  >
                    <Text fontSize={11} fontWeight="700" color="$color11" letterSpacing={0.4}>
                      {catalog.brand.game.toUpperCase()}
                    </Text>
                  </XStack>
                </XStack>
                <Paragraph size="$2" color="$color11">
                  {catalog.brand.tagline}
                </Paragraph>
              </YStack>
            </XStack>

            <XStack
              items="center"
              gap="$2"
              bg="$background"
              borderWidth={1}
              borderColor="$color5"
              borderRadius="$6"
              p="$2"
              flexWrap="wrap"
            >
              <XStack items="center" gap="$2" px="$2">
                <Tag size={16} color="$color10" />
                <Text fontSize={15} fontWeight="700" color="$color12">
                  #{townTag}
                </Text>
              </XStack>
              <XStack items="center" gap="$2" px="$3" py="$2" bg="$color3" borderRadius="$10">
                <ShieldCheck size={16} color="$accent10" />
                <Text fontSize={13} fontWeight="700" color="$accent10">
                  {townName} · Sv. {townLevel}
                </Text>
              </XStack>
              <Button
                size="$3"
                chromeless
                icon={<LogOut size={16} color="$color10" />}
                onPress={handleLogout}
                aria-label="Bağlantıyı kes"
              >
                <Text color="$color10">Çıkış</Text>
              </Button>
            </XStack>
          </XStack>

          {/* Category tabs */}
          <XStack gap="$2" flexWrap="wrap">
            {catalog.categories.map((cat) => {
              const Icon = iconByName[cat.icon] ?? Coins
              const active = cat.id === activeCategoryId
              return (
                <Button
                  key={cat.id}
                  size="$4"
                  borderRadius="$10"
                  bg={active ? '$green9' : '$background'}
                  borderWidth={1}
                  borderColor={active ? '$green9' : '$color5'}
                  icon={<GalleryImage width={18} height={18} name={cat.icon} />}
                  onPress={() => onSelectCategory(cat.id)}
                  pressStyle={{ opacity: 0.9 }}
                >
                  <Text fontWeight="700" color={active ? 'white' : '$color11'}>
                    {cat.name}
                  </Text>
                </Button>
              )
            })}
          </XStack>
        </YStack>
      </YStack>

      <ScrollView flex={1} contentContainerStyle={{ paddingBottom: 140 }}>
        <YStack
          maxWidth={1280}
          width="100%"
          alignSelf="center"
          px="$4"
          py="$5"
          gap="$5"
          $sm={{ px: '$6' }}
        >
          {/* Connected spotlight */}
          <YStack
            bg="$background"
            borderWidth={2}
            borderColor="$accent5"
            borderRadius="$7"
            p="$4"
            gap="$4"
            $sm={{ p: '$5' }}
          >
            <XStack
              gap="$4"
              flexDirection="column"
              $md={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <XStack gap="$3" items="flex-start" flex={1}>
                <YStack
                  width={48}
                  height={48}
                  borderRadius="$10"
                  bg="$green9"
                  items="center"
                  justify="center"
                  flexShrink={0}
                >
                  <CheckCircle2 size={24} color="white" />
                </YStack>
                <YStack gap="$2" flex={1}>
                  <XStack gap="$2" flexWrap="wrap" items="center">
                    <XStack
                      px="$2.5"
                      py="$1"
                      borderRadius="$10"
                      bg="$accent2"
                      borderWidth={1}
                      borderColor="$accent5"
                    >
                      <Text fontSize={11} fontWeight="700" color="$accent10" letterSpacing={0.4}>
                        BAĞLANTI AKTİF
                      </Text>
                    </XStack>
                    <Text fontSize={12} color="$color10">
                      #{townTag} · {townName}
                    </Text>
                  </XStack>
                  <H3 fontFamily="$heading" size="$7" color="$accent10">
                    Township hesabına bağlanıldı!
                  </H3>
                  <Paragraph size="$2" color="$color11">
                    Aşağıdan doğrudan paket seçebilir veya test için anında hediye kaynak
                    alabilirsin.
                  </Paragraph>
                </YStack>
              </XStack>

              <XStack gap="$2" flexWrap="wrap">
                {catalog.giftActions.map((gift) => {
                  const GiftIcon = iconByName[gift.icon] ?? Gift
                  return (
                    <Button
                      key={gift.id}
                      size="$4"
                      bg={tone.bgSoft}
                      borderWidth={1}
                      borderColor={tone.border}
                      borderRadius="$10"
                      icon={<GiftIcon size={18} color={tone.text} />}
                      onPress={() => handleGift(gift)}
                      pressStyle={{ opacity: 0.9, scale: 0.99 }}
                    >
                      <Text fontWeight="700" color={tone.text} fontSize={13}>
                        {gift.label}
                      </Text>
                    </Button>
                  )
                })}
              </XStack>
            </XStack>
          </YStack>

          {/* Packages header */}
          <XStack
            justify="space-between"
            gap="$3"
            flexDirection="column"
            $sm={{ flexDirection: 'row', alignItems: 'flex-end' }}
          >
            <YStack gap="$2" flex={1}>
              <XStack alignSelf="flex-start" px="$2.5" py="$1" borderRadius="$10" bg={tone.bg}>
                <Text fontSize={11} fontWeight="700" color={tone.text} letterSpacing={0.4}>
                  {activeCategory.eyebrow.toUpperCase()}
                </Text>
              </XStack>
              <H2 fontFamily="$heading" size="$8" color="$color12">
                Hazır Paketler
              </H2>
              <Paragraph size="$3" color="$color11">
                Ekstra bonuslu kasaba sandıklarından birini doğrudan seç.
              </Paragraph>
            </YStack>
            {/* 
            <Button
              size="$4"
              bg="$background"
              borderWidth={1}
              borderColor="$color5"
              borderRadius="$10"
              iconAfter={
                customOpen ? (
                  <ChevronUp size={16} color="$accent10" />
                ) : (
                  <ChevronDown size={16} color="$accent10" />
                )
              }
              onPress={() => setCustomOpen((v) => !v)}
            >
              <Text fontWeight="700" color="$accent10">
                {customOpen ? 'Özel Miktarı Gizle' : 'Özel Miktar Ekle (Opsiyonel)'}
              </Text>
            </Button> */}
          </XStack>

          {/* Package grid */}
          <XStack flexWrap="wrap" gap="$4">
            {activeCategory.packages.map((pkg) => {
              const selected = selectedMode === 'package' && selectedPackageId === pkg.id
              const Icon = iconByName[activeCategory.icon] ?? Coins
              return (
                <YStack
                  key={pkg.id}
                  width="100%"
                  $sm={{ width: '48%' as any }}
                  $md={{ width: '31.5%' as any }}
                  bg={selected ? '$color2' : '$color1'}
                  borderWidth={selected ? 2 : 1}
                  borderColor={selected ? '$green9' : '$color5'}
                  borderRadius="$6"
                  p="$4"
                  gap="$4"
                  position="relative"
                  shadowColor={selected ? '$shadowColor' : 'transparent'}
                  shadowOpacity={selected ? 0.08 : 0}
                  shadowRadius={10}
                  shadowOffset={{ width: 0, height: 3 }}
                >
                  {pkg.badge ? (
                    <XStack
                      position="absolute"
                      t={-10}
                      r={16}
                      bg="$color12"
                      px="$2.5"
                      py="$1"
                      borderRadius="$3"
                    >
                      <Text fontSize={11} fontWeight="700" color="$color1">
                        {pkg.badge}
                      </Text>
                    </XStack>
                  ) : null}

                  <YStack gap="$3">
                    <XStack justify="space-between" items="center" gap="$2">
                      <YStack
                        width={42}
                        height={42}
                        borderRadius="$4"
                        bg={tone.bg}
                        items="center"
                        justify="center"
                      >
                        {/* <Icon size={22} color={tone.text} /> */}
                        {pkg.badge ? (
                          <GalleryImage name={pkg.badge} width={22} height={22} />
                        ) : (
                          <Icon size={22} color={tone.text} />
                        )}
                        {/* <GalleryImage name="Cash" width={22} height={22} /> */}
                      </YStack>
                      <XStack px="$2.5" py="$1" borderRadius="$10" bg="$color3">
                        <Text fontSize={12} fontWeight="700" color="$accent10">
                          {pkg.bonus}
                        </Text>
                      </XStack>
                    </XStack>

                    <YStack gap="$1">
                      <Text fontFamily="$body" fontSize={20} fontWeight="700" color="$color12">
                        {formatNumber(pkg.amount)} {activeCategory.name}
                      </Text>
                      <Paragraph size="$2" color="$color11">
                        {pkg.title}
                      </Paragraph>
                    </YStack>
                  </YStack>

                  <Separator />

                  <XStack justify="space-between" items="flex-end" gap="$3">
                    <Text fontFamily="$heading" fontSize={26} fontWeight="700" color="$accent10">
                      {formatPrice(pkg.price)}
                    </Text>
                  </XStack>

                  <Button
                    size="$4"
                    bg={selected ? '$green10' : '$green9'}
                    borderRadius="$10"
                    onPress={() => {
                      setSelectedMode('package')
                      setSelectedPackageId(pkg.id)
                    }}
                    pressStyle={{ opacity: 0.92, scale: 0.99 }}
                  >
                    <Text fontWeight="700" color={selected ? '$color1' : 'white'}>
                      {selected ? 'Seçildi' : 'Paketi Seç'}
                    </Text>
                  </Button>
                </YStack>
              )
            })}
          </XStack>

          {/* Custom amount */}
          {customOpen ? (
            <YStack
              maxWidth={720}
              bg="$background"
              borderWidth={1}
              borderColor="$color5"
              borderRadius="$7"
              p="$4"
              gap="$4"
              $sm={{ p: '$5' }}
            >
              <XStack justify="space-between" gap="$3" items="flex-start">
                <YStack gap="$1" flex={1}>
                  <Text fontSize={11} fontWeight="700" color="$accent10" letterSpacing={0.5}>
                    İSTEĞE BAĞLI · ÖZEL GİRİŞ
                  </Text>
                  <H3 fontFamily="$heading" size="$7" color="$color12">
                    Özel Miktar Belirle
                  </H3>
                  <Paragraph size="$2" color="$color11">
                    İstediğin {activeCategory.name} miktarını kendin yaz veya adımlarla artır.
                  </Paragraph>
                </YStack>
                <YStack
                  width={48}
                  height={48}
                  borderRadius="$4"
                  bg={tone.bg}
                  items="center"
                  justify="center"
                >
                  {(() => {
                    const Icon = iconByName[activeCategory.icon] ?? Coins
                    return <Icon size={24} color={tone.text} />
                  })()}
                </YStack>
              </XStack>

              <Separator />

              <YStack gap="$2">
                <Text fontSize={14} fontWeight="700" color="$color12">
                  Miktarı gir veya artır
                </Text>
                <XStack gap="$2" items="center">
                  <Button
                    size="$4"
                    width={48}
                    circular
                    bg="$color2"
                    borderWidth={1}
                    borderColor="$color5"
                    icon={Minus}
                    onPress={() => changeCustom(-activeCategory.step)}
                    aria-label="Miktarı azalt"
                  />
                  <XStack
                    flex={1}
                    minHeight={48}
                    borderWidth={1}
                    borderColor="$color5"
                    bg="$color2"
                    borderRadius="$4"
                    items="center"
                    justify="center"
                    px="$3"
                  >
                    <Text fontFamily="$heading" fontSize={24} fontWeight="700" color="$color12">
                      {formatNumber(customAmount)}
                    </Text>
                  </XStack>
                  <Button
                    size="$4"
                    width={48}
                    circular
                    bg="$color2"
                    borderWidth={1}
                    borderColor="$color5"
                    icon={Plus}
                    onPress={() => changeCustom(activeCategory.step)}
                    aria-label="Miktarı artır"
                  />
                </XStack>
                <XStack justify="space-between">
                  <Text fontSize={12} color="$color10">
                    {formatNumber(activeCategory.min)}
                  </Text>
                  <Text fontSize={12} color="$color10">
                    {formatNumber(Math.round((activeCategory.min + activeCategory.max) / 2))}
                  </Text>
                  <Text fontSize={12} color="$color10">
                    {formatNumber(activeCategory.max)}
                  </Text>
                </XStack>
                {/* Range input for web; degrades gracefully on native */}
                {typeof document !== 'undefined' ? (
                  <input
                    type="range"
                    min={activeCategory.min}
                    max={activeCategory.max}
                    step={activeCategory.step}
                    value={customAmount}
                    onChange={(e) =>
                      setCustomAmount(clampAmount(activeCategory, Number(e.target.value)))
                    }
                    style={{ width: '100%', accentColor: theme.primary?.get() as string }}
                    aria-label="Özel miktar kaydırıcısı"
                  />
                ) : null}
              </YStack>

              <YStack gap="$2">
                <Text fontSize={11} fontWeight="700" color="$color10" letterSpacing={0.4}>
                  HIZLI EKLEME ADIMLARI
                </Text>
                <XStack gap="$2" flexWrap="wrap">
                  {activeCategory.quickSteps.map((stepVal) => (
                    <Button
                      key={stepVal}
                      flex={1}
                      minWidth={90}
                      size="$3"
                      bg="$color3"
                      borderWidth={1}
                      borderColor="$color5"
                      borderRadius="$10"
                      onPress={() => changeCustom(stepVal)}
                    >
                      <Text fontWeight="700" color="$color11">
                        +{formatNumber(stepVal)}
                      </Text>
                    </Button>
                  ))}
                </XStack>
              </YStack>

              <XStack
                bg="$color2"
                borderWidth={1}
                borderColor="$color5"
                borderRadius="$5"
                p="$4"
                justify="space-between"
                items="center"
                gap="$3"
                flexWrap="wrap"
              >
                <YStack gap="$1">
                  <Paragraph size="$2" color="$color11">
                    Hesaplanan Tutar
                  </Paragraph>
                  <Text fontSize={12} color="$color10">
                    {activeCategory.unitLabel}
                  </Text>
                </YStack>
                <Text fontFamily="$heading" fontSize={30} fontWeight="700" color="$accent10">
                  {formatPrice(customPrice)}
                </Text>
              </XStack>

              <Button
                size="$5"
                bg="$green9"
                hoverStyle={{ bg: '$green10', opacity: 0.95 }}
                borderRadius="$10"
                icon={<Plus size={18} color="white" />}
                onPress={() => {
                  setSelectedMode('custom')
                  setSelectedPackageId(null)
                }}
                pressStyle={{ opacity: 0.92 }}
              >
                <Text fontWeight="700" color="white">
                  {formatNumber(customAmount)} {activeCategory.name} Özel Miktarı Seç
                </Text>
              </Button>
            </YStack>
          ) : null}
        </YStack>
        <YStack pb={120}>
          <SiteFooter />
        </YStack>
      </ScrollView>

      {/* Sticky summary bar */}
      <YStack
        position="absolute"
        b={0}
        l={0}
        r={0}
        bg="$background"
        borderTopWidth={1}
        borderTopColor="$color5"
        px="$4"
        py="$3"
        $sm={{ px: '$6' }}
        style={{ backdropFilter: 'blur(8px)' } as any}
      >
        <XStack
          maxWidth={1280}
          width="100%"
          alignSelf="center"
          justify="space-between"
          items="center"
          gap="$3"
          flexDirection="column"
          $sm={{ flexDirection: 'row' }}
        >
          <XStack gap="$3" items="center" flex={1} flexWrap="wrap">
            <XStack items="center" gap="$1.5" px="$3" py="$2" bg="$color3" borderRadius="$10">
              <Users size={15} color="$accent10" />
              <Text fontSize={13} fontWeight="700" color="$accent10">
                #{townTag}
              </Text>
            </XStack>
            <YStack flex={1} minWidth={220}>
              <Text fontSize={14} fontWeight="700" color="$color12" numberOfLines={1}>
                {summary?.title}
              </Text>
              <Text fontSize={12} color="$color10" numberOfLines={1}>
                {summary?.detail}
              </Text>
            </YStack>
          </XStack>

          <XStack
            items="center"
            gap="$4"
            alignSelf="stretch"
            justify="space-between"
            $sm={{ alignSelf: 'auto', justifyContent: 'flex-end' }}
          >
            <YStack items="flex-end">
              <Text fontSize={11} fontWeight="700" color="$color10" letterSpacing={0.4}>
                TOPLAM
              </Text>
              <Text fontFamily="$heading" fontSize={28} fontWeight="700" color="$accent10">
                {formatPrice(summary?.total ?? 0)}
              </Text>
            </YStack>
            <Button
              size="$5"
              bg="$green9"
              hoverStyle={{ bg: '$green10', opacity: 0.95 }}
              borderRadius="$10"
              iconAfter={<ArrowRight size={18} color="white" />}
              onPress={handleConfirm}
              disabled={!summary || summary.total <= 0 || confirming}
              opacity={!summary || summary.total <= 0 ? 0.55 : 1}
              minWidth={180}
            >
              <Text fontWeight="700" color="white">
                {confirming ? 'Onaylanıyor...' : 'Seçimi Onayla'}
              </Text>
            </Button>
          </XStack>
        </XStack>
      </YStack>

      {/* Toast */}
      {toast ? (
        <XStack
          position="absolute"
          t={20}
          r={20}
          l={20}
          $sm={{ l: 'auto', maxWidth: 460 }}
          bg="$green9"
          borderRadius="$5"
          px="$4"
          py="$3"
          gap="$2"
          items="center"
          shadowColor="$shadowColor"
          shadowOpacity={0.2}
          shadowRadius={16}
          shadowOffset={{ width: 0, height: 6 }}
        >
          <CheckCircle2 size={20} color="white" />
          <Text color="white" fontSize={14} fontWeight="700" flex={1}>
            {toast}
          </Text>
        </XStack>
      ) : null}
    </YStack>
  )
}
