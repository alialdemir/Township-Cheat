'use client'

import { Text, View, html } from '@tamagui/tailwind'
import { useTranslation } from '@repo/ui'

type Props = {
  onGoStore: () => void
  onDownloadApp: () => void
  onLogin: () => void
}

const steps = [
  { n: '1', icon: 'link', title: 'Hesabınızı bağlayın', body: 'Telefonunuzdaki oyunu bir sosyal medya hesabına bağlayarak ilerlemenizi güvenceye alın.' },
  { n: '2', icon: 'laptop', title: "App'i yükleyin", body: 'Township Market masaüstü uygulamasını bilgisayarınıza indirin ve çalıştırın.' },
  { n: '3', icon: 'sync', title: 'Köyünüzü eşleyin', body: 'Masaüstü uygulaması telefonunuzdaki aynı hesaba giriş yaparak köyünüzü otomatik algılar.' },
  { n: '4', icon: 'cart', title: 'Satın alın & senkronize edin', body: 'Mağazadan satın alın, siparişleriniz masaüstü uygulaması üzerinden köyünüze aktarılır.' },
] as const

export function LandingScreen({ onGoStore, onDownloadApp, onLogin }: Props) {
  const { t } = useTranslation()

  return (
    <View className="flex-1 bg-light-surface dark:bg-dark-surface">
      <html.header className="bg-light-surface border-b border-light-outline-variant">
        <View className="max-w-[1280px] w-full self-center px-[24px] py-[14px] flex-row items-center justify-between gap-[16px] flex-wrap">
          <View className="flex-row items-center gap-[10px]">
            <View className="w-[40px] h-[40px] rounded-[8px] bg-light-primary items-center justify-center">
              <Text className="text-light-on-primary font-headline text-[16px] font-bold">T</Text>
            </View>
            <View>
              <Text className="font-headline text-[18px] font-bold text-light-on-surface">Township Market</Text>
              <Text className="font-label text-[12px] font-semibold text-light-outline">Masaüstü Uygulaması</Text>
            </View>
          </View>
          <View className="flex-row items-center gap-[10px] flex-wrap">
            <html.button onClick={onLogin} className="px-[14px] py-[10px] bg-transparent border-0">
              <Text className="font-label text-[14px] font-semibold text-light-primary">{t('header.login')}</Text>
            </html.button>
            <html.button onClick={onDownloadApp} className="inline-flex items-center justify-center rounded-full bg-light-primary px-[24px] py-[14px] border border-light-primary">
              <Text className="font-label text-[14px] font-semibold text-light-on-primary">Desktop App İndir</Text>
            </html.button>
          </View>
        </View>
      </html.header>

      <html.main className="flex-1">
        <html.section className="max-w-[1280px] w-full mx-auto px-[24px] py-[48px] grid grid-cols-1 lg:grid-cols-12 gap-[32px] items-center">
          <View className="lg:col-span-7 flex flex-col gap-[20px]">
            <View className="self-start bg-light-surface-container-low border border-light-outline-variant px-[12px] py-[6px] rounded-full">
              <Text className="font-label text-[12px] font-semibold text-light-primary">Windows &amp; macOS Masaüstü Uygulaması v2.4</Text>
            </View>
            <Text className="font-headline text-[44px] leading-[48px] font-bold tracking-[-1px] text-light-on-surface">
              {t('landing.heroTitle')}
            </Text>
            <Text className="font-body text-[16px] leading-[24px] text-light-on-surface-variant max-w-[620px]">
              {t('landing.heroSubtitle')}
            </Text>
            <View className="flex-row gap-[12px] flex-wrap pt-[8px]">
              <html.button onClick={onDownloadApp} className="inline-flex items-center justify-center rounded-full bg-light-primary px-[24px] py-[14px] border border-light-primary">
                <Text className="font-label text-[14px] font-semibold text-light-on-primary">{t('landing.downloadApp')}</Text>
              </html.button>
              <html.button onClick={onGoStore} className="inline-flex items-center justify-center rounded-full bg-transparent px-[24px] py-[14px] border border-light-outline-variant">
                <Text className="font-label text-[14px] font-semibold text-light-on-surface">{t('landing.goToStore')}</Text>
              </html.button>
            </View>
            <View className="flex-row gap-[16px] flex-wrap pt-[8px]">
              {['Güvenli ödeme', 'Hızlı teslimat', 'Türkçe destek'].map((item) => (
                <Text key={item} className="font-label text-[12px] font-semibold text-light-on-surface-variant">✓ {item}</Text>
              ))}
            </View>
          </View>

          <View className="lg:col-span-5 flex flex-col gap-[10px]">
            <View className="rounded-[16px] overflow-hidden border border-light-outline-variant bg-light-surface-container-high min-h-[320px] items-center justify-center p-[24px]">
              <View className="w-full max-w-[420px] bg-light-surface rounded-[12px] border border-light-outline-variant p-[20px] gap-[12px]">
                <View className="flex-row justify-between items-center">
                  <Text className="font-headline text-[16px] font-bold text-light-on-surface">Township Market</Text>
                  <View className="bg-light-surface-container px-[8px] py-[4px] rounded-full">
                    <Text className="font-label text-[11px] font-bold text-light-primary">v2.4</Text>
                  </View>
                </View>
                <Text className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">Köyünüz bağlandı. Paketler ve Ambar senkronizasyona hazır.</Text>
                <View className="gap-[8px]">
                  {['T-Cash paketi hazır', 'Ambar senkronizasyonu bekliyor', 'Güvenli bağlantı aktif'].map((t) => (
                    <View key={t} className="flex-row items-center gap-[8px] bg-light-surface-container-low rounded-[8px] p-[10px] border border-light-surface-variant">
                      <View className="w-[8px] h-[8px] rounded-full bg-light-primary" />
                      <Text className="font-label text-[12px] font-semibold text-light-on-surface">{t}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
            <Text className="font-body text-[12px] text-light-outline">*Masaüstü uygulaması Windows 10+ ve macOS 12+ üzerinde çalışır.</Text>
          </View>
        </html.section>

        <html.section className="bg-light-surface-container-low border-y border-light-outline-variant py-[48px]">
          <View className="max-w-[1280px] w-full self-center px-[24px] gap-[24px]">
            <View className="gap-[8px] items-center">
              <Text className="font-label text-[12px] font-bold tracking-[0.5px] text-light-primary">NASIL ÇALIŞIR?</Text>
              <Text className="font-headline text-[28px] leading-[34px] font-bold text-light-on-surface text-center">4 adımda köyünüze ulaşın</Text>
              <Text className="font-body text-[16px] leading-[24px] text-light-on-surface-variant text-center max-w-[720px]">
                Kurulum dakikalar sürer. Masaüstü uygulaması hesabınızı güvenle bağlar ve satın aldığınız paketleri köyünüze aktarır.
              </Text>
            </View>
            <View className="flex-row flex-wrap gap-[16px]">
              {steps.map((s) => (
                <View key={s.n} className="flex-1 basis-[240px] min-w-[240px] bg-light-surface border border-light-outline-variant rounded-[8px] p-[24px] gap-[10px]">
                  <View className="flex-row justify-between items-center">
                    <View className="w-[36px] h-[36px] rounded-full bg-light-primary items-center justify-center">
                      <Text className="font-label text-[12px] font-bold text-light-on-primary">{s.n}</Text>
                    </View>
                    <Text className="text-[20px]">{s.icon === 'link' ? '🔗' : s.icon === 'laptop' ? '💻' : s.icon === 'sync' ? '🔄' : '🛒'}</Text>
                  </View>
                  <Text className="font-title text-[16px] font-bold text-light-on-surface">{s.title}</Text>
                  <Text className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">{s.body}</Text>
                </View>
              ))}
            </View>
          </View>
        </html.section>

        <html.section className="max-w-[1280px] w-full mx-auto px-[24px] py-[48px]">
          <View className="bg-light-surface-container border border-light-outline-variant rounded-[16px] p-[32px] gap-[16px] flex-row flex-wrap items-center justify-between">
            <View className="flex-1 min-w-[280px] gap-[10px]">
              <Text className="font-label text-[12px] font-bold text-light-primary">GÜVENLİ &amp; SENKRONİZE</Text>
              <Text className="font-headline text-[28px] leading-[34px] font-bold text-light-on-surface">Township Market Masaüstü Uygulaması</Text>
              <Text className="font-body text-[16px] leading-[24px] text-light-on-surface-variant">
                Uygulamayı bilgisayarınıza kurduğunuzda oyun verileriniz otomatik algılanır, mağaza paketleri ve otomasyon deposu tek tıkla köyünüze aktarılır.
              </Text>
              <View className="gap-[6px] pt-[4px]">
                {['Otomatik Köy Algılama', 'Ambar & Extra Üretim Desteği', 'Güvenli Veri Aktarımı'].map((f) => (
                  <Text key={f} className="font-label text-[14px] font-semibold text-light-on-surface">• {f}</Text>
                ))}
              </View>
            </View>
            <View className="gap-[10px] min-w-[220px]">
              <html.button onClick={onDownloadApp} className="inline-flex items-center justify-center rounded-full bg-light-primary px-[24px] py-[14px] border border-light-primary">
                <Text className="font-label text-[14px] font-semibold text-light-on-primary">Desktop App İndir</Text>
              </html.button>
              <Text className="font-body text-[12px] text-light-outline text-center">Windows 10+ / macOS 12+</Text>
            </View>
          </View>
        </html.section>
      </html.main>

      <html.footer className="border-t border-light-outline-variant bg-light-surface py-[32px]">
        <View className="max-w-[1280px] w-full self-center px-[24px] gap-[24px]">
          <View className="flex-row flex-wrap gap-[24px] justify-between">
            <View className="min-w-[220px] max-w-[360px] gap-[8px]">
              <Text className="font-headline text-[18px] font-bold text-light-on-surface">Township Market</Text>
              <Text className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">
                Township oyuncuları için masaüstü uygulaması destekli T-Cash, Altın ve oyun içi malzeme platformu.
              </Text>
            </View>
            <View className="min-w-[160px] gap-[8px]">
              <Text className="font-label text-[12px] font-bold text-light-on-surface">MAĞAZA</Text>
              {['Mağaza Ana Sayfası', 'T-Cash & Altın Paketleri', 'Otomasyon & Ambar', 'Desktop App'].map((l) => (
                <Text key={l} className="font-body text-[14px] text-light-on-surface-variant">{l}</Text>
              ))}
            </View>
            <View className="min-w-[160px] gap-[8px]">
              <Text className="font-label text-[12px] font-bold text-light-on-surface">DESTEK &amp; YASAL</Text>
              {['Yardım Merkezi', 'Kullanım Şartları', 'Gizlilik Politikası', 'Çerez Tercihleri'].map((l) => (
                <Text key={l} className="font-body text-[14px] text-light-on-surface-variant">{l}</Text>
              ))}
            </View>
          </View>
          <View className="border-t border-light-outline-variant pt-[16px] flex-row justify-between flex-wrap gap-[8px]">
            <Text className="font-body text-[12px] text-light-outline">© 2026 Township Market. Tüm hakları saklıdır.</Text>
            <Text className="font-body text-[12px] text-light-outline">Playrix ile bağlantılı değildir.</Text>
          </View>
        </View>
      </html.footer>
    </View>
  )
}
