'use client'

import { useEffect, useMemo, useState } from 'react'
import { SiteFooter } from '../site-footer'
import {
  BrandButton,
  Button,
  H2,
  H3,
  Paragraph,
  ScrollView,
  Separator,
  Spinner,
  Text,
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
import { isBackendEnabled } from '../../lib/backend-api'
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
  type CatalogPackage,
  type SessionInfo,
} from '../../lib/catalog'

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

const iconImageByName: Record<string, string> = {
  Coins: '/icons/coin.webp',
  Banknote: '/icons/Cash.webp',
  Cash: '/icons/Cash.webp',
  Coin2: '/icons/coin.webp',
  gold: '/icons/coin.webp',
  tcash: '/icons/Cash.webp',
}

function ResourceIcon({ name, size = 20 }: { name: string; size?: number }) {
  const src = iconImageByName[name]
  if (src) {
    return (
      <img
        src={src}
        alt=""
        style={{ width: size, height: size, objectFit: 'contain', display: 'block' }}
      />
    )
  }
  const Icon = iconByName[name] ?? Coins
  return <Icon size={size} color="$accent10" />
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
  const [catalog, setCatalog] = useState<Catalog | null>(null)
  const [session, setSession] = useState<SessionInfo | null>(null)
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all')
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
        // const first = data.categories[0]
        // if (first) {
        // setCustomAmount(first.defaultCustom)
        // // preselect popular package for a lively initial state
        // const popular =
        //   first.packages.find((p) => p.badge?.toLowerCase().includes('pop')) || first.packages[1]
        // if (popular) {
        //   setSelectedPackageId(popular.id)
        //   setSelectedMode('package')
        // }
        // }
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

  const isAll = activeCategoryId === 'all'

  // Het filter "Tümü" veya seçili kategori; özet/özel miktar için daima bir kategori referansı tutulur.
  const activeCategory = useMemo(() => {
    if (!catalog || catalog.categories.length === 0) return null
    return catalog.categories.find((c) => c.id === activeCategoryId) ?? catalog.categories[0]
  }, [catalog, activeCategoryId])

  const visibleCategories = useMemo(() => {
    if (!catalog) return []
    return isAll ? catalog.categories : catalog.categories.filter((c) => c.id === activeCategoryId)
  }, [catalog, isAll, activeCategoryId])

  useEffect(() => {
    if (activeCategory) {
      setCustomAmount(activeCategory.defaultCustom)
    }
  }, [activeCategory?.id])

  const selectedPackage = useMemo(() => {
    if (!selectedMode || selectedMode !== 'package' || !selectedPackageId || !catalog) return null
    for (const cat of catalog.categories) {
      const found = cat.packages.find((p) => p.id === selectedPackageId)
      if (found) return { pkg: found, category: cat }
    }
    return null
  }, [catalog, selectedMode, selectedPackageId])

  const customPrice = useMemo(() => {
    if (!activeCategory) return 0
    return calculateCustomPrice(activeCategory, customAmount)
  }, [activeCategory, customAmount])

  const summary = useMemo(() => {
    if (!activeCategory) return null
    if (selectedMode === 'package' && selectedPackage) {
      return {
        title: `${formatNumber(selectedPackage.pkg.amount)} ${selectedPackage.category.name} · ${selectedPackage.pkg.title}`,
        detail: `Hazır Paket (${selectedPackage.pkg.bonus}) · Anında şehir hesabına teslimat`,
        total: selectedPackage.pkg.price,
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
    setCustomOpen(false)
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
    const tag = session?.townTag ?? catalog?.town.tag ?? 'TM000'
    setToast(`#${tag} ${action.toast}`)
  }

  const handleConfirm = async () => {
    const chosen = selectedPackage
    if (!chosen || !summary || summary.total <= 0) return
    if (selectedMode !== 'package' && selectedMode !== 'custom') return
    if (isBackendEnabled() && selectedMode !== 'package') return
    setConfirming(true)
    try {
      const order =
        selectedMode === 'package'
          ? {
              categoryId: chosen.category.id,
              categoryName: chosen.category.name,
              icon: chosen.category.icon,
              mode: 'package' as const,
              packageId: chosen.pkg.id,
              title: chosen.pkg.title,
              amount: chosen.pkg.amount,
              bonus: chosen.pkg.bonus,
              total: chosen.pkg.price,
              detail: `Hazır Paket (${chosen.pkg.bonus}) · Anında şehir hesabına teslimat`,
            }
          : {
              categoryId: activeCategory!.id,
              categoryName: activeCategory!.name,
              icon: activeCategory!.icon,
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
        px="$2"
      >
        <Text color="$red10" fontWeight="700">
          Bir sorun oluştu
        </Text>
        <Paragraph color="$color11" text="center">
          {error || 'Katalog verisi bulunamadı.'}
        </Paragraph>
        <BrandButton label="Yeniden dene" onPress={() => location.reload()} />
      </YStack>
    )
  }

  const brandName = catalog.brand?.name ?? 'Township Market'
  const townTag = session?.townTag ?? catalog.town?.tag ?? '-'
  const townName = session?.townName ?? catalog.town?.name ?? 'Kasaba'
  const townLevel = session?.level ?? catalog.town?.level ?? 1

  return (
    <YStack flex={1} bg="$background" minHeight="100vh">
      {/* Kompakt üst bant */}
      <YStack bg="$color2" borderBottomWidth={1} borderBottomColor="$color5">
        <YStack
          maxWidth={1280}
          width="100%"
          alignSelf="center"
          px="$4"
          py="$2.5"
          gap="$2.5"
          $sm={{ px: '$6' }}
        >
          <XStack
            gap="$3"
            items="center"
            justify="space-between"
            flexDirection="column"
            $sm={{ flexDirection: 'row' }}
          >
            <XStack
              cursor="pointer"
              onPress={() => (window.location.href = loadSession() ? '/store' : '/landing')}
            >
              <BrandLogo size={36} showText name={brandName} subtitle={undefined} />
            </XStack>

            <XStack
              items="center"
              gap="$2"
              bg="$background"
              borderWidth={1}
              borderColor="$color5"
              borderRadius="$10"
              px="$2.5"
              py="$1.5"
              flexWrap="wrap"
            >
              <XStack items="center" gap="$1.5">
                <Tag size={14} color="$color10" />
                <Text fontSize={13} fontWeight="700" color="$color12">
                  #{townTag}
                </Text>
              </XStack>
              <XStack items="center" gap="$1.5" px="$2" py="$1" bg="$color3" borderRadius="$10">
                <ShieldCheck size={14} color="$accent10" />
                <Text fontSize={12} fontWeight="700" color="$accent10">
                  {townName} · Sv. {townLevel}
                </Text>
              </XStack>
              <Button
                size="$2"
                chromeless
                icon={<LogOut size={14} color="$color10" />}
                onPress={handleLogout}
                aria-label="Bağlantıyı kes"
              >
                <Text color="$color10">Çıkış</Text>
              </Button>
            </XStack>
          </XStack>

          {/* Kategori filtreleri: ilk başta Tümü seçili */}
          <XStack gap="$2" flexWrap="wrap">
            <BrandButton
              label="Tümü"
              tone={isAll ? 'primary' : 'outline'}
              size="$3"
              onPress={() => onSelectCategory('all')}
            />
            {catalog.categories.map((cat) => {
              const active = !isAll && cat.id === activeCategoryId
              return (
                <Button
                  key={cat.id}
                  size="$3"
                  borderRadius="$10"
                  bg={active ? '$green9' : '$background'}
                  borderWidth={1}
                  borderColor={active ? '$green9' : '$color5'}
                  icon={<ResourceIcon name={cat.icon} size={16} />}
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
          py="$4"
          gap="$4"
          $sm={{ px: '$6' }}
        >
          {/* Kompakt bağlantı + hediye çubuğu */}
          <XStack
            bg="$color1"
            borderWidth={1}
            borderColor="$accent5"
            borderRadius="$6"
            p="$3"
            gap="$3"
            items="center"
            justify="space-between"
            flexWrap="wrap"
          >
            <XStack items="center" gap="$2.5" flex={1}>
              <YStack
                width={32}
                height={32}
                borderRadius="$10"
                bg="$green9"
                items="center"
                justify="center"
                flexShrink={0}
              >
                <CheckCircle2 size={18} color="white" />
              </YStack>
              <YStack gap="$1" flex={1}>
                <Text fontSize={14} fontWeight="700" color="$accent10">
                  Bağlantı aktif · #{townTag} {townName}
                </Text>
                <Text fontSize={12} color="$color10">
                  Paket seç veya test için anında hediye kaynak al.
                </Text>
              </YStack>
            </XStack>

            <XStack gap="$2" flexWrap="wrap">
              {catalog.giftActions.map((gift) => {
                const GiftIcon = iconByName[gift.icon] ?? Gift
                return (
                  <Button
                    key={gift.id}
                    size="$3"
                    bg={tone.bgSoft}
                    borderWidth={1}
                    borderColor={tone.border}
                    borderRadius="$10"
                    icon={<GiftIcon size={16} color={tone.text} />}
                    onPress={() => handleGift(gift)}
                    pressStyle={{ opacity: 0.9, scale: 0.99 }}
                  >
                    <Text fontWeight="700" color={tone.text} fontSize={12}>
                      {gift.label}
                    </Text>
                  </Button>
                )
              })}
            </XStack>
          </XStack>

          {/* Kategori bölümleri ("Tümü" seçiliyken hepsi) */}
          {visibleCategories.map((cat) => (
            <YStack key={cat.id} gap="$3">
              <XStack justify="space-between" gap="$3" items="center" flexWrap="wrap">
                <XStack items="center" gap="$2.5" flex={1}>
                  <YStack
                    width={34}
                    height={34}
                    borderRadius="$6"
                    bg={tone.bg}
                    items="center"
                    justify="center"
                  >
                    <ResourceIcon name={cat.icon} size={20} />
                  </YStack>
                  <YStack gap="$1">
                    <Text fontSize={11} fontWeight="700" color={tone.text} letterSpacing={0.4}>
                      {cat.eyebrow.toUpperCase()}
                    </Text>
                    <H2 fontFamily="$heading" size="$7" color="$color12">
                      {cat.name} Paketleri
                    </H2>
                  </YStack>
                </XStack>
                {!isAll && !isBackendEnabled() ? (
                  <BrandButton
                    label={customOpen ? 'Özel Miktarı Gizle' : 'Özel Miktar Ekle'}
                    tone="outline"
                    size="$3"
                    iconAfter={
                      customOpen ? (
                        <ChevronUp size={16} color="$green10" />
                      ) : (
                        <ChevronDown size={16} color="$green10" />
                      )
                    }
                    onPress={() => setCustomOpen((v) => !v)}
                  />
                ) : null}
              </XStack>

              {/* Paket ızgarası */}
              <XStack flexWrap="wrap" gap="$4">
                {cat.packages.map((pkg) => {
                  const selected = selectedMode === 'package' && selectedPackageId === pkg.id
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
                      gap="$3"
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
                            width={40}
                            height={40}
                            borderRadius="$4"
                            bg={tone.bg}
                            items="center"
                            justify="center"
                          >
                            <ResourceIcon name={cat.icon} size={22} />
                          </YStack>
                          <XStack px="$2.5" py="$1" borderRadius="$10" bg="$color3">
                            <Text fontSize={12} fontWeight="700" color="$accent10">
                              {pkg.bonus}
                            </Text>
                          </XStack>
                        </XStack>

                        <YStack gap="$1">
                          <Text fontFamily="$body" fontSize={19} fontWeight="700" color="$color12">
                            {formatNumber(pkg.amount)} {cat.name}
                          </Text>
                          <Paragraph size="$2" color="$color11">
                            {pkg.title}
                          </Paragraph>
                        </YStack>
                      </YStack>

                      <Separator />

                      <XStack justify="space-between" items="flex-end" gap="$3">
                        <Text
                          fontFamily="$heading"
                          fontSize={24}
                          fontWeight="700"
                          color="$accent10"
                        >
                          {formatPrice(pkg.price)}
                        </Text>
                      </XStack>

                      <BrandButton
                        label={selected ? 'Seçildi' : 'Paketi Seç'}
                        tone={selected ? 'outline' : 'primary'}
                        onPress={() => {
                          setSelectedMode('package')
                          setSelectedPackageId(pkg.id)
                        }}
                      />
                    </YStack>
                  )
                })}
              </XStack>

              {/* Özel miktar (yalnızca tek kategori görünümünde) */}
              {!isAll && !isBackendEnabled() && customOpen ? (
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
                        İstediğin {cat.name} miktarını kendin yaz veya adımlarla artır.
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
                      <ResourceIcon name={cat.icon} size={24} />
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
                        onPress={() => changeCustom(-cat.step)}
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
                        onPress={() => changeCustom(cat.step)}
                        aria-label="Miktarı artır"
                      />
                    </XStack>
                    <XStack justify="space-between">
                      <Text fontSize={12} color="$color10">
                        {formatNumber(cat.min)}
                      </Text>
                      <Text fontSize={12} color="$color10">
                        {formatNumber(Math.round((cat.min + cat.max) / 2))}
                      </Text>
                      <Text fontSize={12} color="$color10">
                        {formatNumber(cat.max)}
                      </Text>
                    </XStack>
                    {typeof document !== 'undefined' ? (
                      <input
                        type="range"
                        min={cat.min}
                        max={cat.max}
                        step={cat.step}
                        value={customAmount}
                        onChange={(e) => setCustomAmount(clampAmount(cat, Number(e.target.value)))}
                        aria-label="Özel miktar kaydırıcısı"
                      />
                    ) : null}
                  </YStack>

                  <YStack gap="$2">
                    <Text fontSize={11} fontWeight="700" color="$color10" letterSpacing={0.4}>
                      HIZLI EKLEME ADIMLARI
                    </Text>
                    <XStack gap="$2" flexWrap="wrap">
                      {cat.quickSteps.map((stepVal) => (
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
                        {cat.unitLabel}
                      </Text>
                    </YStack>
                    <Text fontFamily="$heading" fontSize={30} fontWeight="700" color="$accent10">
                      {formatPrice(customPrice)}
                    </Text>
                  </XStack>

                  <BrandButton
                    label={`${formatNumber(customAmount)} ${cat.name} Özel Miktarı Seç`}
                    size="$5"
                    icon={<Plus size={18} color="white" />}
                    onPress={() => {
                      setSelectedMode('custom')
                      setSelectedPackageId(null)
                    }}
                  />
                </YStack>
              ) : null}
            </YStack>
          ))}

          <SiteFooter />
        </YStack>
      </ScrollView>

      {/* Sabit özet çubuğu */}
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
            <BrandButton
              label={confirming ? 'Onaylanıyor...' : 'Seçimi Onayla'}
              size="$5"
              iconAfter={<ArrowRight size={18} color="white" />}
              onPress={handleConfirm}
              disabled={!summary || summary.total <= 0 || confirming}
              opacity={!summary || summary.total <= 0 ? 0.55 : 1}
              minWidth={180}
            />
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
