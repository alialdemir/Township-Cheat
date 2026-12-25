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
  XStack,
  YStack,
} from '@my/ui'
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  ShieldCheck,
} from '@tamagui/lucide-icons'
import {
  isBackendEnabled,
  loadActiveGameFileId,
  loadBackendToken,
  purchasePackage,
} from '../../lib/backend-api'
import {
  detectCardBrand,
  fetchCatalog,
  formatNumber,
  formatPrice,
  loadPendingOrder,
  loadSession,
  maskCardNumber,
  saveCompletedOrder,
  type Catalog,
  type OrderSelection,
  type SessionInfo,
} from '../../lib/catalog'

type Props = {
  onBack: () => void
  onSuccess: () => void
}

export function CheckoutScreen({ onBack, onSuccess }: Props) {
  const [catalog, setCatalog] = useState<Catalog | null>(null)
  const [session, setSession] = useState<SessionInfo | null>(null)
  const [order, setOrder] = useState<OrderSelection | null>(null)
  const [loading, setLoading] = useState(true)

  const [holder, setHolder] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setSession(loadSession())
    setOrder(loadPendingOrder())
    let mounted = true
    fetchCatalog()
      .then((d) => {
        if (mounted) setCatalog(d)
      })
      .catch(() => null)
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  const townTag = session?.townTag ?? catalog?.town.tag ?? 'KSP000'
  const townName = session?.townName ?? catalog?.town.name ?? 'Kasaba'
  const townLevel = session?.level ?? catalog?.town.level ?? 1

  const digits = useMemo(() => cardNumber.replace(/\D/g, ''), [cardNumber])
  const brand = useMemo(() => detectCardBrand(digits), [digits])

  const onCardNumberChange = (value: string) => {
    setCardNumber(maskCardNumber(value))
  }

  const onExpiryChange = (value: string) => {
    const d = value.replace(/\D/g, '').slice(0, 4)
    if (d.length <= 2) setExpiry(d)
    else setExpiry(`${d.slice(0, 2)}/${d.slice(2)}`)
  }

  const backendMode = isBackendEnabled()

  const onPay = async () => {
    if (!order || !session) return
    setError(null)

    if (backendMode) {
      // Backend modunda yalnızca packageId + gameFileId (+ hosted paymentToken) gönderilir.
      // Ham kart bilgisi hiçbir koşulda backend'e iletilmez.
      const gameFileId = loadActiveGameFileId()
      if (!order.packageId || !gameFileId || !loadBackendToken()) {
        return setError('Backend oturumu veya paket bilgisi eksik. Lütfen tekrar bağlanın.')
      }
      const resolvedPaymentToken =
        paymentToken.trim() ||
        (typeof sessionStorage !== 'undefined'
          ? (sessionStorage.getItem('township-payment-token') ?? '')
          : '')
      if (!resolvedPaymentToken) {
        return setError(
          "Gerçek ödeme için hosted ödeme tokenı gerekli. Ham kart verisi backend'e gönderilmez. Ödeme sağlayıcısından alınan tokenı aşağıdaki alana yapıştırın.",
        )
      }

      setSubmitting(true)
      try {
        const payment = await purchasePackage({
          packageId: order.packageId,
          gameFileId,
          ...(couponCode.trim() ? { campaignCode: couponCode.trim() } : {}),
          paymentToken: resolvedPaymentToken,
        })
        if (payment.status === 'FAILED') {
          throw new Error(payment.failureReason || 'Ödeme başarısız oldu.')
        }
        if (payment.status !== 'COMPLETED' || !payment.targetGameFileId) {
          throw new Error('Ödeme alındı, XML güncellemesi sürüyor. Lütfen tekrar deneyin.')
        }
        saveCompletedOrder({
          ...order,
          // Backend doğruladığı fiyat/miktarı kullan (frontend değeri yalnızca önizleme).
          amount: payment.amount,
          total: payment.finalPrice ?? payment.price,
          originalTotal: payment.price,
          discountAmount: payment.discountAmount ?? undefined,
          discountRate: payment.discountRate ?? undefined,
          campaignName: payment.campaignName ?? undefined,
          orderId: payment.paymentId,
          townTag,
          townName,
          townLevel,
          cardLast4: '••••',
          cardBrand: 'Hosted',
          createdAt: payment.createdAt,
          downloadUrl: payment.downloadUrl ?? undefined,
          targetGameFileId: payment.targetGameFileId,
        })
        onSuccess()
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : 'Ödeme sırasında bir hata oluştu.')
      } finally {
        setSubmitting(false)
      }
      return
    }

    const cleanDigits = cardNumber.replace(/\D/g, '')
    if (holder.trim().length < 3) return setError('Kart üzerindeki isim en az 3 karakter olmalı.')
    if (cleanDigits.length < 12) return setError('Kart numarası geçersiz.')
    if (!/^\d{2}\/\d{2}$/.test(expiry))
      return setError('Son kullanma tarihi AA/YY formatında olmalı.')
    if (!/^\d{3,4}$/.test(cvv)) return setError('CVV 3 veya 4 haneli olmalı.')

    setSubmitting(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          townTag,
          townName,
          categoryId: order.categoryId,
          packageId: order.packageId,
          mode: order.mode,
          amount: order.amount,
          total: order.total,
          card: { holder, number: cleanDigits, expiry, cvv },
        }),
      })
      const data = await res.json()
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Ödeme tamamlanamadı.')
      }

      saveCompletedOrder({
        ...order,
        orderId: data.orderId,
        townTag,
        townName,
        townLevel,
        cardLast4: cleanDigits.slice(-4),
        cardBrand: brand,
        createdAt: data.paidAt || new Date().toISOString(),
      })
      onSuccess()
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Ödeme sırasında bir hata oluştu.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <YStack flex={1} minHeight="100vh" items="center" justify="center" bg="$background" gap="$3">
        <Spinner size="large" color="$green9" />
        <Text color="$color11">Ödeme bilgileri yükleniyor...</Text>
      </YStack>
    )
  }

  if (!order || !session) {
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
        <Text fontWeight="700" color="$color12">
          Ödenecek sipariş bulunamadı
        </Text>
        <Paragraph color="$color11" text="center">
          Önce mağazadan bir paket veya özel miktar seçmelisin.
        </Paragraph>
        <Button bg="$green9" borderRadius="$10" onPress={onBack}>
          <Text color="white" fontWeight="700">
            Mağazaya Dön
          </Text>
        </Button>
      </YStack>
    )
  }

  return (
    <YStack flex={1} bg="$background" minHeight="100vh">
      <YStack bg="$color2" borderBottomWidth={1} borderBottomColor="$color5">
        <YStack
          maxWidth={1200}
          width="100%"
          alignSelf="center"
          px="$4"
          py="$4"
          gap="$3"
          $sm={{ px: '$6' }}
        >
          <XStack justify="space-between" items="center" gap="$3" flexWrap="wrap">
            <XStack items="center" gap="$3">
              <Button
                size="$3"
                bg="$background"
                borderWidth={1}
                borderColor="$color5"
                borderRadius="$10"
                icon={<ArrowLeft size={16} color="$green10" />}
                onPress={onBack}
              >
                <Text color="$green10" fontWeight="700">
                  Mağazaya Dön
                </Text>
              </Button>
              <XStack items="center" gap="$2" cursor="pointer" onPress={() => (window.location.href = loadSession() ? '/store' : '/landing')}>
                <img
                  src="/icons/logo.jpeg"
                  alt="Township Market"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 8,
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <H2 fontFamily="$heading" size="$7" color="$green10">
                  Township Market
                </H2>
              </XStack>
            </XStack>

            <XStack items="center" gap="$2" flexWrap="wrap">
              <StepPill label="1. Ürün Seçimi" done />
              <Text color="$color9">›</Text>
              <StepPill label="2. Ödeme Bilgileri" active />
              <Text color="$color9">›</Text>
              <StepPill label="3. Teslimat" />
            </XStack>
          </XStack>
        </YStack>
      </YStack>

      <ScrollView flex={1} contentContainerStyle={{ paddingBottom: 40 }}>
        <YStack
          maxWidth={1200}
          width="100%"
          alignSelf="center"
          px="$4"
          py="$5"
          gap="$4"
          $sm={{ px: '$6' }}
        >
          <YStack gap="$2">
            <Text fontSize={12} fontWeight="700" color="$green10" letterSpacing={0.5}>
              GÜVENLİ ÖDEME ADIMI
            </Text>
            <H2 fontFamily="$heading" size="$8" color="$color12">
              Ödeme ve Kart Bilgileri
            </H2>
            <Paragraph color="$color11">
              Ödemen onaylandığı anda seçtiğin kaynaklar şehir hesabına otomatik tanımlanır.
            </Paragraph>
          </YStack>

          <XStack
            gap="$4"
            flexDirection="column"
            $md={{ flexDirection: 'row', alignItems: 'flex-start' }}
          >
            <YStack flex={2} gap="$4" width="100%">
              <YStack
                bg="$background"
                borderWidth={1}
                borderColor="$color5"
                borderRadius="$6"
                p="$4"
                gap="$3"
              >
                <XStack justify="space-between" items="center" gap="$3" flexWrap="wrap">
                  <XStack items="center" gap="$3">
                    <YStack
                      width={42}
                      height={42}
                      borderRadius="$10"
                      bg="$color3"
                      items="center"
                      justify="center"
                    >
                      <MapPin size={20} color="$green10" />
                    </YStack>
                    <YStack>
                      <Text fontSize={11} fontWeight="700" color="$color10" letterSpacing={0.4}>
                        TESLİMAT HESABI
                      </Text>
                      <Text fontSize={16} fontWeight="700" color="$color12">
                        #{townTag} · {townName} (Sv. {townLevel})
                      </Text>
                    </YStack>
                  </XStack>
                  <XStack
                    items="center"
                    gap="$1.5"
                    px="$3"
                    py="$2"
                    bg="$green2"
                    borderRadius="$10"
                    borderWidth={1}
                    borderColor="$green6"
                  >
                    <CheckCircle2 size={14} color="$green10" />
                    <Text fontSize={12} fontWeight="700" color="$green10">
                      Doğrulandı
                    </Text>
                  </XStack>
                </XStack>
              </YStack>

              <YStack
                bg="$background"
                borderWidth={1}
                borderColor="$color5"
                borderRadius="$6"
                p="$4"
                gap="$4"
                $sm={{ p: '$5' }}
              >
                <XStack
                  justify="space-between"
                  items="center"
                  gap="$2"
                  pb="$3"
                  borderBottomWidth={1}
                  borderBottomColor="$color5"
                >
                  <XStack items="center" gap="$2">
                    <CreditCard size={20} color="$green10" />
                    <H3 fontFamily="$heading" size="$6" color="$color12">
                      Kredi Kartı Bilgileri
                    </H3>
                  </XStack>
                  <XStack px="$2.5" py="$1" bg="$green2" borderRadius="$10">
                    <Text fontSize={11} fontWeight="700" color="$green10">
                      {backendMode ? 'Hosted Tokenization' : 'Sadece Kredi Kartı'}
                    </Text>
                  </XStack>
                </XStack>

                {backendMode ? (
                  <YStack gap="$3">
                    <XStack bg="$color2" borderWidth={1} borderColor="$color5" p="$3" borderRadius="$4" gap="$2" items="center">
                      <Lock size={18} color="$green10" />
                      <Paragraph size="$2" color="$color11" flex={1}>
                        Gerçek modda ham kart verisi frontend/backend tarafından saklanmaz veya loglanmaz.
                        Ödeme, PCI uyumlu hosted tokenization ile alınan token üzerinden başlatılır.
                      </Paragraph>
                    </XStack>
                    <Field label="Kupon Kodu (opsiyonel)">
                      <InputLike
                        value={couponCode}
                        onChangeText={setCouponCode}
                        placeholder="Kupon kodunu girin"
                        autoCapitalize="characters"
                        autoCorrect={false}
                      />
                    </Field>
                    <Field label="Hosted Ödeme Tokenı">
                      <InputLike
                        value={paymentToken}
                        onChangeText={setPaymentToken}
                        placeholder="Ödeme sağlayıcısından alınan token"
                        autoCapitalize="none"
                        autoCorrect={false}
                      />
                    </Field>
                    <Text fontSize={11} color="$color10">
                      Token ayrıca <Text fontWeight="700">sessionStorage['township-payment-token']</Text> ile sağlanabilir.
                    </Text>
                  </YStack>
                ) : (
                  <>
                    <XStack bg="$yellow2" borderWidth={1} borderColor="$yellow7" p="$3" borderRadius="$4">
                      <Text fontSize={12} color="$yellow11">
                        Demo modu: gerçek ödeme alınmaz, kart doğrulanmaz/tahsil edilmez ve XML güncellenmez. Gerçek akış için <Text fontWeight="700">NEXT_PUBLIC_BACKEND_URL</Text> ile backend bağlanmalıdır.
                      </Text>
                    </XStack>
                    <Field label="Kart Üzerindeki İsim">
                      <InputLike
                        value={holder}
                        onChangeText={setHolder}
                        placeholder="Ad Soyad"
                        autoComplete="cc-name"
                      />
                    </Field>

                    <Field label="Kart Numarası">
                      <XStack
                        items="center"
                        borderWidth={1}
                        borderColor="$color5"
                        bg="$color2"
                        borderRadius="$4"
                        px="$3"
                        minHeight={48}
                      >
                        <CreditCard size={18} color="$color10" />
                        <InputLike
                          value={cardNumber}
                          onChangeText={onCardNumberChange}
                          placeholder="0000 0000 0000 0000"
                          autoComplete="cc-number"
                          inputMode="numeric"
                          flex={1}
                          borderWidth={0}
                          bg="transparent"
                          px="$2"
                        />
                        <XStack px="$2" py="$1" bg="$color3" borderRadius="$2">
                          <Text fontSize={11} fontWeight="700" color="$green10">
                            {brand}
                          </Text>
                        </XStack>
                      </XStack>
                    </Field>

                    <XStack gap="$3" flexDirection="column" $sm={{ flexDirection: 'row' }}>
                      <YStack flex={1}>
                        <Field label="Son Kullanma Tarihi">
                          <InputLike
                            value={expiry}
                            onChangeText={onExpiryChange}
                            placeholder="AA/YY"
                            autoComplete="cc-exp"
                            inputMode="numeric"
                          />
                        </Field>
                      </YStack>
                      <YStack flex={1}>
                        <Field label="Güvenlik Kodu (CVV)">
                          <InputLike
                            value={cvv}
                            onChangeText={(v: string) => setCvv(v.replace(/\D/g, '').slice(0, 4))}
                            placeholder="•••"
                            autoComplete="cc-csc"
                            inputMode="numeric"
                            secureTextEntry
                          />
                        </Field>
                      </YStack>
                    </XStack>
                    <Field label="Kupon Kodu (opsiyonel)">
                      <InputLike
                        value={couponCode}
                        onChangeText={setCouponCode}
                        placeholder="Kupon kodunu girin"
                        autoCapitalize="characters"
                        autoCorrect={false}
                      />
                    </Field>
                  </>
                )}

                {error ? (
                  <XStack bg="$red2" borderWidth={1} borderColor="$red6" p="$3" borderRadius="$4">
                    <Text color="$red10" fontSize={13}>
                      {error}
                    </Text>
                  </XStack>
                ) : null}

                <XStack
                  bg="$color2"
                  borderWidth={1}
                  borderColor="$color5"
                  p="$3"
                  borderRadius="$4"
                  gap="$2"
                  items="center"
                >
                  <Lock size={18} color="$green10" />
                  <Paragraph size="$2" color="$color11" flex={1}>
                    {backendMode
                      ? 'Backend yalnızca packageId doğrular; fiyat/miktar/planCode sunucudan çözülür ve XML yalnızca ödeme başarıyla doğrulandıktan sonra güncellenir.'
                      : 'Kart bilgilerin 256-bit SSL ile şifrelenir ve ödeme isteği güvenli şekilde işlenir.'}
                  </Paragraph>
                </XStack>
              </YStack>
            </YStack>

            <YStack flex={1} width="100%" $md={{ maxWidth: 420 }}>
              <YStack
                bg="$background"
                borderWidth={1}
                borderColor="$color5"
                borderRadius="$6"
                p="$4"
                gap="$4"
                $sm={{ p: '$5' }}
              >
                <YStack gap="$1" pb="$3" borderBottomWidth={1} borderBottomColor="$color5">
                  <H3 fontFamily="$heading" size="$6" color="$color12">
                    Sipariş Özeti
                  </H3>
                  <Paragraph size="$2" color="$color11">
                    Teslim edilecek kaynak ve tutar detayı
                  </Paragraph>
                </YStack>
                <XStack bg="$blue2" borderWidth={1} borderColor="$blue6" p="$3" borderRadius="$4">
                  <Text fontSize={12} color="$blue11">
                    İndirim/kampanya tanımlıysa ödeme sırasında otomatik uygulanır. Kupon kodu girişi bu ekranda bulunmuyor.
                  </Text>
                </XStack>

                <XStack
                  bg="$color2"
                  borderWidth={1}
                  borderColor="$color5"
                  borderRadius="$5"
                  p="$3"
                  gap="$3"
                  items="center"
                >
                  <YStack
                    width={48}
                    height={48}
                    borderRadius="$4"
                    bg="$yellow3"
                    items="center"
                    justify="center"
                  >
                    <Text fontSize={22}>🪙</Text>
                  </YStack>
                  <YStack flex={1}>
                    <Text fontSize={15} fontWeight="700" color="$color12">
                      {formatNumber(order.amount)} {order.categoryName}
                    </Text>
                    <Text fontSize={12} color="$color11">
                      {order.title} · {order.bonus}
                    </Text>
                  </YStack>
                  <Text fontSize={15} fontWeight="700" color="$color12">
                    {formatPrice(order.total)}
                  </Text>
                </XStack>

                <YStack gap="$2" pb="$3" borderBottomWidth={1} borderBottomColor="$color5">
                  <Row label="Ara Toplam" value={formatPrice(order.total)} />
                  <Row label="Anında Teslimat Ücreti" value="Ücretsiz" valueColor="$green10" />
                  <Row label="Hedef Şehir" value={`#${townTag} · ${townName}`} />
                </YStack>

                <XStack justify="space-between" items="flex-end">
                  <Text fontSize={18} fontWeight="700" color="$color12">
                    Ödenecek Tutar
                  </Text>
                  <Text fontFamily="$heading" fontSize={30} fontWeight="700" color="$green10">
                    {formatPrice(order.total)}
                  </Text>
                </XStack>

                <Button
                  size="$5"
                  bg="$green9"
                  borderRadius="$10"
                  icon={<Lock size={18} color="white" />}
                  onPress={onPay}
                  disabled={submitting}
                  opacity={submitting ? 0.7 : 1}
                  pressStyle={{ opacity: 0.92 }}
                >
                  <Text color="white" fontWeight="700" fontSize={15}>
                    {submitting
                      ? 'Ödeme işleniyor...'
                      : `${formatPrice(order.total)} Ödemeyi Tamamla`}
                  </Text>
                </Button>

                <XStack items="center" justify="center" gap="$1.5">
                  <ShieldCheck size={14} color="$color10" />
                  <Text fontSize={11} color="$color10">
                    Güvenli ödeme · Anında teslimat
                  </Text>
                </XStack>
              </YStack>
            </YStack>
          </XStack>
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

function Field({ label, children }: { label: string; children: any }) {
  return (
    <YStack gap="$1.5">
      <Text fontSize={14} fontWeight="700" color="$color12">
        {label}
      </Text>
      {children}
    </YStack>
  )
}

function InputLike(props: any) {
  const {
    value,
    onChangeText,
    placeholder,
    flex,
    borderWidth = 1,
    bg = '$color2',
    px = '$3',
    ...rest
  } = props
  return (
    <XStack
      borderWidth={borderWidth}
      borderColor="$color5"
      bg={bg}
      borderRadius="$4"
      minHeight={48}
      items="center"
      px={px}
      flex={flex}
    >
      <input
        value={value}
        onChange={(e) => onChangeText(e.target.value)}
        placeholder={placeholder}
        autoComplete={rest.autoComplete}
        inputMode={rest.inputMode}
        type={rest.secureTextEntry ? 'password' : 'text'}
        style={{
          width: '100%',
          height: 46,
          border: 'none',
          outline: 'none',
          background: 'transparent',
          fontSize: 15,
          fontFamily: 'Karla, sans-serif',
          color: 'inherit',
        }}
      />
    </XStack>
  )
}

function Row({ label, value, valueColor }: { label: string; value: string; valueColor?: any }) {
  return (
    <XStack justify="space-between" gap="$3">
      <Text fontSize={14} color="$color10">
        {label}
      </Text>
      <Text fontSize={14} fontWeight="700" color={valueColor ?? '$color12'}>
        {value}
      </Text>
    </XStack>
  )
}
