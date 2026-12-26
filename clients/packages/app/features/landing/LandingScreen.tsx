'use client'

import { Image, ScrollView } from 'react-native'
import { Text, View } from '@tamagui/tailwind'
import { useTranslation } from '@repo/ui'

type Props = {
  onGoStore: () => void
  onDownloadApp: () => void
  onLogin: () => void
}

const steps = [
  { n: '1', icon: '🔗', title: 'Hesabınızı bağlayın', body: 'Telefonunuzdaki oyunu bir sosyal medya hesabına bağlayarak ilerlemenizi güvenceye alın.' },
  { n: '2', icon: '💻', title: "App'i yükleyin", body: 'Township Market masaüstü uygulamasını bilgisayarınıza indirin ve çalıştırın.' },
  { n: '3', icon: '🔄', title: 'Köyünüzü eşleyin', body: 'Masaüstü uygulaması telefonunuzdaki aynı hesaba giriş yaparak köyünüzü otomatik algılar.' },
  { n: '4', icon: '🛒', title: 'Satın alın & senkronize edin', body: 'Mağazadan satın alın, siparişleriniz masaüstü uygulaması üzerinden köyünüze aktarılır.' },
] as const

export function LandingScreen({ onGoStore, onDownloadApp, onLogin }: Props) {
  const { t } = useTranslation()

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFFFF' }} contentContainerStyle={{ minHeight: '100%' }}>
      <View className="bg-light-surface border-b border-light-outline-variant">
        <View className="max-w-[1280px] w-full self-center px-6 py-[14px] flex-row items-center justify-between gap-4 flex-wrap">
          <View className="flex-row items-center gap-[10px]">
            <Image source={{ uri: '/images/logo.png' }} style={{ width: 40, height: 40, borderRadius: 8 }} />
            <View>
              <Text className="font-headline text-[18px] font-bold text-light-on-surface">Township Market</Text>
              <Text className="font-label text-[12px] font-semibold text-light-outline">Masaüstü Uygulaması</Text>
            </View>
          </View>
          <View className="flex-row items-center gap-[10px] flex-wrap">
            <View onPress={onLogin} className="px-[14px] py-[10px]">
              <Text className="font-label text-[14px] font-semibold text-light-primary">{t('header.login')}</Text>
            </View>
            <View onPress={onDownloadApp} className="items-center justify-center rounded-full bg-light-primary px-6 py-[14px] border border-light-primary">
              <Text className="font-label text-[14px] font-semibold text-light-on-primary">Desktop App İndir</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="max-w-[1280px] w-full self-center px-6 py-12 flex-row flex-wrap gap-8 items-center">
        <View className="flex-1 basis-[320px] min-w-[300px] gap-5">
          <View className="self-start bg-light-surface-container-low border border-light-outline-variant px-3 py-[6px] rounded-full">
            <Text className="font-label text-[12px] font-semibold text-light-primary">Windows &amp; macOS Masaüstü Uygulaması v2.4</Text>
          </View>
          <Text className="font-headline text-[44px] leading-[48px] font-bold tracking-[-1px] text-light-on-surface max-w-[760px]">
            {t('landing.heroTitle')}
          </Text>
          <Text className="font-body text-[16px] leading-[24px] text-light-on-surface-variant max-w-[620px]">
            {t('landing.heroSubtitle')}
          </Text>
          <View className="flex-row gap-3 flex-wrap pt-2">
            <View onPress={onDownloadApp} className="items-center justify-center rounded-full bg-light-primary px-6 py-[14px] border border-light-primary">
              <Text className="font-label text-[14px] font-semibold text-light-on-primary">{t('landing.downloadApp')}</Text>
            </View>
            <View onPress={onGoStore} className="items-center justify-center rounded-full bg-transparent px-6 py-[14px] border border-light-outline-variant">
              <Text className="font-label text-[14px] font-semibold text-light-on-surface">{t('landing.goToStore')}</Text>
            </View>
          </View>
          <View className="flex-row gap-4 flex-wrap pt-2">
            {['Güvenli ödeme', 'Hızlı teslimat', 'Türkçe destek'].map((item) => (
              <Text key={item} className="font-label text-[12px] font-semibold text-light-on-surface-variant">✓ {item}</Text>
            ))}
          </View>
        </View>

        <View className="flex-1 basis-[280px] min-w-[280px] gap-[10px]">
          <View className="rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container-high min-h-[320px] items-center justify-center p-6">
            <View className="w-full max-w-[420px] bg-light-surface rounded-[12px] border border-light-outline-variant p-5 gap-3">
              <View className="flex-row justify-between items-center">
                <Text className="font-headline text-[16px] font-bold text-light-on-surface">Township Market</Text>
                <View className="bg-light-surface-container px-2 py-1 rounded-full">
                  <Text className="font-label text-[11px] font-bold text-light-primary">v2.4</Text>
                </View>
              </View>
              <Text className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">Köyünüz bağlandı. Paketler ve Ambar senkronizasyona hazır.</Text>
              <View className="gap-2">
                {['T-Cash paketi hazır', 'Ambar senkronizasyonu bekliyor', 'Güvenli bağlantı aktif'].map((line) => (
                  <View key={line} className="flex-row items-center gap-2 bg-light-surface-container-low rounded-[8px] p-[10px] border border-light-surface-variant">
                    <View className="w-2 h-2 rounded-full bg-light-primary" />
                    <Text className="font-label text-[12px] font-semibold text-light-on-surface">{line}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
          <Text className="font-body text-[12px] text-light-outline">*Masaüstü uygulaması Windows 10+ ve macOS 12+ üzerinde çalışır.</Text>
        </View>
      </View>

      <View className="bg-light-surface-container-low border-t border-b border-light-outline-variant py-12">
        <View className="max-w-[1280px] w-full self-center px-6 gap-6">
          <View className="gap-2 items-center">
            <Text className="font-label text-[12px] font-bold tracking-[0.5px] text-light-primary">NASIL ÇALIŞIR?</Text>
            <Text className="font-headline text-[28px] leading-[34px] font-bold text-light-on-surface text-center">4 adımda köyünüze ulaşın</Text>
            <Text className="font-body text-[16px] leading-[24px] text-light-on-surface-variant text-center max-w-[720px]">
              Kurulum dakikalar sürer. Masaüstü uygulaması hesabınızı güvenle bağlar ve satın aldığınız paketleri köyünüze aktarır.
            </Text>
          </View>
          <View className="flex-row flex-wrap gap-4">
            {steps.map((s) => (
              <View key={s.n} className="flex-1 basis-[240px] min-w-[240px] bg-light-surface border border-light-outline-variant rounded-[8px] p-6 gap-[10px]">
                <View className="flex-row justify-between items-center">
                  <View className="w-9 h-9 rounded-full bg-light-primary items-center justify-center">
                    <Text className="font-label text-[12px] font-bold text-light-on-primary">{s.n}</Text>
                  </View>
                  <Text className="text-[20px]">{s.icon}</Text>
                </View>
                <Text className="font-title text-[16px] font-bold text-light-on-surface">{s.title}</Text>
                <Text className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">{s.body}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View className="max-w-[1280px] w-full self-center px-6 py-12">
        <View className="bg-light-surface-container border border-light-outline-variant rounded-2xl p-8 gap-4 flex-row flex-wrap items-center justify-between">
          <View className="flex-1 min-w-[280px] gap-[10px]">
            <Text className="font-label text-[12px] font-bold text-light-primary">GÜVENLİ &amp; SENKRONİZE</Text>
            <Text className="font-headline text-[28px] leading-[34px] font-bold text-light-on-surface">Township Market Masaüstü Uygulaması</Text>
            <Text className="font-body text-[16px] leading-[24px] text-light-on-surface-variant">
              Uygulamayı bilgisayarınıza kurduğunuzda oyun verileriniz otomatik algılanır, mağaza paketleri ve otomasyon deposu tek tıkla köyünüze aktarılır.
            </Text>
            <View className="gap-[6px] pt-1">
              {['Otomatik Köy Algılama', 'Ambar & Extra Üretim Desteği', 'Güvenli Veri Aktarımı'].map((f) => (
                <Text key={f} className="font-label text-[14px] font-semibold text-light-on-surface">• {f}</Text>
              ))}
            </View>
          </View>
          <View className="gap-[10px] min-w-[220px]">
            <View onPress={onDownloadApp} className="items-center justify-center rounded-full bg-light-primary px-6 py-[14px] border border-light-primary">
              <Text className="font-label text-[14px] font-semibold text-light-on-primary">Desktop App İndir</Text>
            </View>
            <Text className="font-body text-[12px] text-light-outline text-center">Windows 10+ / macOS 12+</Text>
          </View>
        </View>
      </View>

      <View className="border-t border-light-outline-variant bg-light-surface py-8">
        <View className="max-w-[1280px] w-full self-center px-6 gap-6">
          <View className="flex-row flex-wrap gap-6 justify-between">
            <View className="min-w-[220px] max-w-[360px] gap-2">
              <Text className="font-headline text-[18px] font-bold text-light-on-surface">Township Market</Text>
              <Text className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">
                Township oyuncuları için masaüstü uygulaması destekli T-Cash, Altın ve oyun içi malzeme platformu.
              </Text>
            </View>
            <View className="min-w-[160px] gap-2">
              <Text className="font-label text-[12px] font-bold text-light-on-surface">MAĞAZA</Text>
              {['Mağaza Ana Sayfası', 'T-Cash & Altın Paketleri', 'Otomasyon & Ambar', 'Desktop App'].map((l) => (
                <Text key={l} className="font-body text-[14px] text-light-on-surface-variant">{l}</Text>
              ))}
            </View>
            <View className="min-w-[160px] gap-2">
              <Text className="font-label text-[12px] font-bold text-light-on-surface">DESTEK &amp; YASAL</Text>
              {['Yardım Merkezi', 'Kullanım Şartları', 'Gizlilik Politikası', 'Çerez Tercihleri'].map((l) => (
                <Text key={l} className="font-body text-[14px] text-light-on-surface-variant">{l}</Text>
              ))}
            </View>
          </View>
          <View className="border-t border-light-outline-variant pt-4 flex-row justify-between flex-wrap gap-2">
            <Text className="font-body text-[12px] text-light-outline">© 2026 Township Market. Tüm hakları saklıdır.</Text>
            <Text className="font-body text-[12px] text-light-outline">Playrix ile bağlantılı değildir.</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}
