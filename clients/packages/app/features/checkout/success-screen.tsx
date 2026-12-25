'use client'

import { useEffect, useState } from 'react'
import { SiteFooter } from '../site-footer'
import {
  Button,
  H2,
  H3,
  Paragraph,
  ScrollView,
  Text,
  XStack,
  YStack,
} from '@my/ui'
import { CheckCircle2, Copy, Download, Store } from '@tamagui/lucide-icons'
import { saveUpdatedXml } from '../../lib/backend-api'
import {
  clearCompletedOrder,
  clearPendingOrder,
  formatNumber,
  formatPrice,
  loadCompletedOrder,
  loadSession,
  type CompletedOrder,
} from '../../lib/catalog'

type Props = {
  onBackToStore: () => void
}

export function SuccessScreen({ onBackToStore }: Props) {
  const [order, setOrder] = useState<CompletedOrder | null>(null)
  const [copied, setCopied] = useState(false)
  const [downloadError, setDownloadError] = useState<string | null>(null)

  useEffect(() => {
    setOrder(loadCompletedOrder())
    clearPendingOrder()
  }, [])

  const copyOrderId = async () => {
    if (!order) return
    try {
      await navigator.clipboard.writeText(order.orderId)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const handleBack = () => {
    clearCompletedOrder()
    onBackToStore()
  }

  const handleDownloadXml = async () => {
    if (!order?.targetGameFileId) return
    setDownloadError(null)
    try {
      await saveUpdatedXml(order.targetGameFileId)
    } catch {
      setDownloadError('XML indirilemedi. Lütfen tekrar deneyin.')
    }
  }

  if (!order) {
    return (
      <YStack flex={1} minHeight="100vh" items="center" justify="center" bg="$background" gap="$3" px="$4">
        <Text fontWeight="700" color="$color12">Sipariş özeti bulunamadı</Text>
        <Paragraph color="$color11" text="center">Tamamlanan sipariş bilgisi yok.</Paragraph>
        <Button bg="$green9" borderRadius="$10" onPress={onBackToStore}>
          <Text color="white" fontWeight="700">Mağazaya Dön</Text>
        </Button>
      </YStack>
    )
  }

  return (
    <YStack flex={1} bg="$background" minHeight="100vh">
      <YStack bg="$color2" borderBottomWidth={1} borderBottomColor="$color5">
        <YStack maxWidth={1100} width="100%" alignSelf="center" px="$4" py="$4" gap="$3" $sm={{ px: '$6' }}>
          <XStack justify="space-between" items="center" gap="$3" flexWrap="wrap">
            <XStack items="center" gap="$2" cursor="pointer" onPress={() => (window.location.href = loadSession() ? '/store' : '/landing')}>
              <img src="/icons/logo.jpeg" alt="Township Market" style={{ width: 40, height: 40, borderRadius: 8, objectFit: 'cover', display: 'block' }} />
              <H2 fontFamily="$heading" size="$7" color="$green10">Township Market</H2>
            </XStack>
            <XStack items="center" gap="$2" flexWrap="wrap">
              <StepPill label="1. Ürün Seçimi" done />
              <Text color="$color9">›</Text>
              <StepPill label="2. Ödeme Bilgileri" done />
              <Text color="$color9">›</Text>
              <StepPill label="3. Teslimat Tamamlandı" active done />
            </XStack>
          </XStack>
        </YStack>
      </YStack>

      <ScrollView flex={1} contentContainerStyle={{ flexGrow: 1 }}>
        <YStack flex={1} px="$4" py="$6" $sm={{ px: '$6', py: '$8' }} justify="center">
          <YStack
            maxWidth={860}
            width="100%"
            alignSelf="center"
            bg="$background"
            borderWidth={1}
            borderColor="$color5"
            borderRadius="$8"
            p="$5"
            gap="$5"
            items="center"
            $sm={{ p: '$6' }}
          >
            <YStack width={84} height={84} borderRadius={42} bg="$green2" borderWidth={1} borderColor="$green6" items="center" justify="center">
              <CheckCircle2 size={44} color="$green10" />
            </YStack>

            <YStack gap="$2" items="center" maxWidth={620}>
              <XStack px="$3" py="$1.5" bg="$yellow2" borderWidth={1} borderColor="$yellow7" borderRadius="$10">
                <Text fontSize={11} fontWeight="700" color="$yellow11" letterSpacing={0.4}>
                  ANINDA TESLİMAT TAMAMLANDI
                </Text>
              </XStack>
              <H2 fontFamily="$heading" size="$9" color="$green10" text="center">
                Siparişin Başarıyla Teslim Edildi!
              </H2>
              <Paragraph size="$4" color="$color11" text="center">
                {formatNumber(order.amount)} {order.categoryName} ({order.bonus}) kaynağın{' '}
                <Text fontWeight="700" color="$color12">#{order.townTag} ({order.townName})</Text> hesabına anında tanımlandı.
              </Paragraph>
            </YStack>

            <YStack width="100%" bg="$color2" borderWidth={1} borderColor="$color5" borderRadius="$6" p="$4" gap="$4">
              <XStack justify="space-between" items="center" gap="$3" flexWrap="wrap" pb="$3" borderBottomWidth={1} borderBottomColor="$color5">
                <XStack items="center" gap="$3">
                  <YStack width={48} height={48} borderRadius="$4" bg="$yellow3" items="center" justify="center">
                    <Text fontSize={22}>🪙</Text>
                  </YStack>
                  <YStack>
                    <Text fontSize={18} fontWeight="700" color="$color12">
                      {formatNumber(order.amount)} {order.categoryName} · {order.title}
                    </Text>
                    <Text fontSize={13} color="$color11">{order.bonus}</Text>
                  </YStack>
                </XStack>
                <XStack px="$3" py="$1.5" bg="$green2" borderRadius="$10" borderWidth={1} borderColor="$green6">
                  <Text fontSize={12} fontWeight="700" color="$green10">Teslim Edildi</Text>
                </XStack>
              </XStack>

              <XStack flexWrap="wrap" gap="$4">
                <Info label="SİPARİŞ NUMARASI" value={`#${order.orderId}`} />
                <Info label="HEDEF ŞEHİR" value={`#${order.townTag} · ${order.townName}`} />
                <Info label="ÖDEME YÖNTEMİ" value={`${order.cardBrand} •••• ${order.cardLast4}`} />
                <Info label="ÖDENEN TUTAR" value={formatPrice(order.total)} valueColor="$green10" big />
                {order.discountAmount && order.discountAmount > 0 ? (
                  <Info label="İNDİRİM" value={`-${formatPrice(order.discountAmount)}${order.campaignName ? ` (${order.campaignName})` : ''}`} valueColor="$green10" />
                ) : null}
              </XStack>
              {order.downloadUrl && order.targetGameFileId ? (
                <YStack gap="$2" items="center">
                  <Button
                    size="$5"
                    bg="$green9"
                    borderRadius="$10"
                    icon={<Download size={18} color="white" />}
                    onPress={handleDownloadXml}
                    minWidth={260}
                  >
                    <Text color="white" fontWeight="700">Güncel GameInfo.xml İndir</Text>
                  </Button>
                  <Text fontSize={12} color="$color10">Dosya: GameInfo.xml (hesabınıza uygulanmış güncel sürüm)</Text>
                  {downloadError ? <Text fontSize={12} color="$red10">{downloadError}</Text> : null}
                </YStack>
              ) : (
                <YStack gap="$2" items="center" p="$3" bg="$yellow2" borderWidth={1} borderColor="$yellow6" borderRadius="$4">
                  <Text fontSize={13} color="$yellow11" fontWeight="700">XML indirme bağlantısı bu sipariş için oluşturulmadı.</Text>
                  <Text fontSize={12} color="$color10" text="center">
                    Bu ekran demo modunda açıldıysa gerçek XML üretilmez. Gerçek satın almada ödeme tamamlanınca güncel GameInfo.xml indirme bağlantısı burada görünür.
                  </Text>
                </YStack>
              )}
            </YStack>

            <XStack gap="$3" flexWrap="wrap" justify="center" width="100%">
              <Button
                size="$5"
                bg="$green9"
                borderRadius="$10"
                icon={<Store size={18} color="white" />}
                onPress={handleBack}
                minWidth={220}
              >
                <Text color="white" fontWeight="700">Mağazaya Dön</Text>
              </Button>
              <Button
                size="$5"
                bg="$color3"
                borderWidth={1}
                borderColor="$color5"
                borderRadius="$10"
                icon={<Copy size={18} color="$color11" />}
                onPress={copyOrderId}
                minWidth={220}
              >
                <Text color="$color11" fontWeight="700">{copied ? 'Kopyalandı!' : 'Sipariş No Kopyala'}</Text>
              </Button>
            </XStack>
          </YStack>
        </YStack>
        <SiteFooter />
      </ScrollView>
    </YStack>
  )
}

function StepPill({ label, done, active }: { label: string; done?: boolean; active?: boolean }) {
  return (
    <XStack
      items="center"
      gap="$1.5"
      px="$3"
      py="$1.5"
      borderRadius="$10"
      bg={active ? '$green2' : done ? '$color3' : '$background'}
      borderWidth={1}
      borderColor={active ? '$green7' : '$color5'}
    >
      {done ? <CheckCircle2 size={14} color="$green10" /> : null}
      <Text fontSize={12} fontWeight="700" color={active || done ? '$green10' : '$color10'}>
        {label}
      </Text>
    </XStack>
  )
}

function Info({ label, value, valueColor, big }: { label: string; value: string; valueColor?: any; big?: boolean }) {
  return (
    <YStack minWidth={220} flex={1} gap="$1">
      <Text fontSize={11} fontWeight="700" color="$color10" letterSpacing={0.4}>{label}</Text>
      <Text fontSize={big ? 24 : 16} fontWeight="700" color={valueColor ?? '$color12'} fontFamily={big ? '$heading' : '$body'}>
        {value}
      </Text>
    </YStack>
  )
}
