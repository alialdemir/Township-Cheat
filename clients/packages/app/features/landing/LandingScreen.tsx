'use client'

import { Text, View, ScrollView, Pressable, Image } from 'react-native'
import { useTranslation } from '@repo/ui'

type Props = {
  onGoStore: () => void
  onDownloadApp: () => void
  onLogin: () => void
}

const steps = [
  {
    n: '1',
    icon: '🔗',
    title: 'Hesabınızı bağlayın',
    body: 'Telefonunuzdaki oyunu bir sosyal medya hesabına bağlayarak ilerlemenizi güvenceye alın.',
  },
  {
    n: '2',
    icon: '💻',
    title: 'App\'i yükleyin',
    body: 'Township Market masaüstü uygulamasını bilgisayarınıza indirin ve çalıştırın.',
  },
  {
    n: '3',
    icon: '🔄',
    title: 'Köyünüzü eşleyin',
    body: 'Masaüstü uygulaması telefonunuzdaki aynı hesaba giriş yaparak köyünüzü otomatik algılar.',
  },
  {
    n: '4',
    icon: '🛒',
    title: 'Satın alın & senkronize edin',
    body: 'Mağazadan satın alın, siparişleriniz masaüstü uygulaması üzerinden köyünüze aktarılır.',
  },
]

function Btn({
  label,
  onPress,
  variant = 'primary',
}: {
  label: string
  onPress: () => void
  variant?: 'primary' | 'outline'
}) {
  const primary = variant === 'primary'
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: primary ? '#006A38' : 'transparent',
        borderWidth: 1,
        borderColor: primary ? '#006A38' : '#BDCABD',
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 9999,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 8,
      }}
    >
      <Text style={{ color: primary ? '#FFFFFF' : '#171D18', fontSize: 14, fontWeight: '600' }}>
        {label}
      </Text>
    </Pressable>
  )
}

export function LandingScreen({ onGoStore, onDownloadApp, onLogin }: Props) {
  const { t } = useTranslation()
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFFFF' }} contentContainerStyle={{ minHeight: '100%' }}>
      {/* Header */}
      <View style={{ borderBottomWidth: 1, borderBottomColor: '#BDCABD', backgroundColor: '#FFFFFF' }}>
        <View style={{ maxWidth: 1280, width: '100%', alignSelf: 'center', paddingHorizontal: 24, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: '#006A38', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#FFFFFF', fontWeight: '800', fontSize: 16 }}>T</Text>
            </View>
            <View>
              <Text style={{ color: '#171D18', fontSize: 18, fontWeight: '700' }}>Township Market</Text>
              <Text style={{ color: '#6E7A6F', fontSize: 12, fontWeight: '600' }}>Masaüstü Uygulaması</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <Pressable onPress={onLogin} style={{ paddingHorizontal: 14, paddingVertical: 10 }}>
              <Text style={{ color: '#006A38', fontSize: 14, fontWeight: '600' }}>{t('header.login')}</Text>
            </Pressable>
            <Btn label="Desktop App İndir" onPress={onDownloadApp} />
          </View>
        </View>
      </View>

      {/* Hero */}
      <View style={{ maxWidth: 1280, width: '100%', alignSelf: 'center', paddingHorizontal: 24, paddingVertical: 48, flexDirection: 'row', gap: 32, flexWrap: 'wrap', alignItems: 'center' }}>
        <View style={{ flex: 1, minWidth: 300, gap: 20 }}>
          <View style={{ alignSelf: 'flex-start', backgroundColor: '#EFF5ED', borderColor: '#BDCABD', borderWidth: 1, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 9999 }}>
            <Text style={{ color: '#006A38', fontSize: 12, fontWeight: '600' }}>Windows &amp; macOS Masaüstü Uygulaması v2.4</Text>
          </View>
          <Text style={{ color: '#171D18', fontSize: 44, lineHeight: 48, fontWeight: '700', letterSpacing: -1 }}>
            {t('landing.heroTitle')}
          </Text>
          <Text style={{ color: '#3E4A40', fontSize: 16, lineHeight: 24, maxWidth: 620 }}>
            {t('landing.heroSubtitle')}
          </Text>
          <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap', paddingTop: 8 }}>
            <Btn label={t('landing.downloadApp')} onPress={onDownloadApp} />
            <Btn label={t('landing.goToStore')} onPress={onGoStore} variant="outline" />
          </View>
          <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap', paddingTop: 8 }}>
            {['Güvenli ödeme', 'Hızlı teslimat', 'Türkçe destek'].map((item) => (
              <Text key={item} style={{ color: '#3E4A40', fontSize: 12, fontWeight: '600' }}>✓ {item}</Text>
            ))}
          </View>
        </View>
        <View style={{ flex: 1, minWidth: 300 }}>
          <View style={{ borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#BDCABD', backgroundColor: '#D6DCD3', minHeight: 320, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
            <View style={{ width: '100%', maxWidth: 420, backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#BDCABD', padding: 20, gap: 12 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ color: '#171D18', fontSize: 16, fontWeight: '700' }}>Township Market</Text>
                <View style={{ backgroundColor: '#EAF0E7', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 9999 }}>
                  <Text style={{ color: '#006A38', fontSize: 11, fontWeight: '700' }}>v2.4</Text>
                </View>
              </View>
              <Text style={{ color: '#3E4A40', fontSize: 13, lineHeight: 18 }}>Köyünüz bağlandı. Paketler ve Ambar senkronizasyona hazır.</Text>
              <View style={{ gap: 8 }}>
                {['T-Cash paketi hazır', 'Ambar senkronizasyonu bekliyor', 'Güvenli bağlantı aktif'].map((t) => (
                  <View key={t} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#EFF5ED', borderRadius: 8, padding: 10, borderWidth: 1, borderColor: '#D9E6D8' }}>
                    <View style={{ width: 8, height: 8, borderRadius: 9999, backgroundColor: '#006A38' }} />
                    <Text style={{ color: '#171D18', fontSize: 12, fontWeight: '600' }}>{t}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
          <Text style={{ marginTop: 8, color: '#6E7A6F', fontSize: 12 }}>
            *Masaüstü uygulaması Windows 10+ ve macOS 12+ üzerinde çalışır.
          </Text>
        </View>
      </View>

      {/* How it works */}
      <View style={{ backgroundColor: '#EFF5ED', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#BDCABD', paddingVertical: 48 }}>
        <View style={{ maxWidth: 1280, width: '100%', alignSelf: 'center', paddingHorizontal: 24, gap: 24 }}>
          <View style={{ gap: 8, alignItems: 'center' }}>
            <Text style={{ color: '#006A38', fontSize: 12, fontWeight: '700', letterSpacing: 0.5 }}>NASIL ÇALIŞIR?</Text>
            <Text style={{ color: '#171D18', fontSize: 28, lineHeight: 34, fontWeight: '700', textAlign: 'center' }}>4 adımda köyünüze ulaşın</Text>
            <Text style={{ color: '#3E4A40', fontSize: 16, lineHeight: 24, textAlign: 'center', maxWidth: 720 }}>
              Kurulum dakikalar sürer. Masaüstü uygulaması hesabınızı güvenle bağlar ve satın aldığınız paketleri köyünüze aktarır.
            </Text>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
            {steps.map((s) => (
              <View key={s.n} style={{ flexGrow: 1, flexBasis: 240, minWidth: 240, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#BDCABD', borderRadius: 8, padding: 24, gap: 10 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <View style={{ width: 36, height: 36, borderRadius: 9999, backgroundColor: '#006A38', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '700' }}>{s.n}</Text>
                  </View>
                  <Text style={{ fontSize: 20 }}>{s.icon}</Text>
                </View>
                <Text style={{ color: '#171D18', fontSize: 16, fontWeight: '700' }}>{s.title}</Text>
                <Text style={{ color: '#3E4A40', fontSize: 14, lineHeight: 20 }}>{s.body}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Security / Desktop app CTA */}
      <View style={{ maxWidth: 1280, width: '100%', alignSelf: 'center', paddingHorizontal: 24, paddingVertical: 48 }}>
        <View style={{ backgroundColor: '#EAF0E7', borderWidth: 1, borderColor: '#BDCABD', borderRadius: 16, padding: 32, gap: 16, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flex: 1, minWidth: 280, gap: 10 }}>
            <Text style={{ color: '#006A38', fontSize: 12, fontWeight: '700' }}>GÜVENLİ &amp; SENKRONİZE</Text>
            <Text style={{ color: '#171D18', fontSize: 28, lineHeight: 34, fontWeight: '700' }}>Township Market Masaüstü Uygulaması</Text>
            <Text style={{ color: '#3E4A40', fontSize: 16, lineHeight: 24 }}>
              Uygulamayı bilgisayarınıza kurduğunuzda oyun verileriniz otomatik algılanır, mağaza paketleri ve otomasyon deposu tek tıkla köyünüze aktarılır.
            </Text>
            <View style={{ gap: 6, paddingTop: 4 }}>
              {['Otomatik Köy Algılama', 'Ambar & Extra Üretim Desteği', 'Güvenli Veri Aktarımı'].map((f) => (
                <Text key={f} style={{ color: '#171D18', fontSize: 14, fontWeight: '600' }}>• {f}</Text>
              ))}
            </View>
          </View>
          <View style={{ gap: 10, minWidth: 220 }}>
            <Btn label="Desktop App İndir" onPress={onDownloadApp} />
            <Text style={{ color: '#6E7A6F', fontSize: 12, textAlign: 'center' }}>Windows 10+ / macOS 12+</Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={{ borderTopWidth: 1, borderTopColor: '#BDCABD', backgroundColor: '#FFFFFF', paddingVertical: 32 }}>
        <View style={{ maxWidth: 1280, width: '100%', alignSelf: 'center', paddingHorizontal: 24, gap: 24 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 24, justifyContent: 'space-between' }}>
            <View style={{ minWidth: 220, maxWidth: 360, gap: 8 }}>
              <Text style={{ color: '#171D18', fontSize: 18, fontWeight: '700' }}>Township Market</Text>
              <Text style={{ color: '#3E4A40', fontSize: 14, lineHeight: 20 }}>
                Township oyuncuları için masaüstü uygulaması destekli T-Cash, Altın ve oyun içi malzeme platformu.
              </Text>
            </View>
            <View style={{ minWidth: 160, gap: 8 }}>
              <Text style={{ color: '#171D18', fontSize: 12, fontWeight: '700' }}>MAĞAZA</Text>
              {['Mağaza Ana Sayfası', 'T-Cash & Altın Paketleri', 'Otomasyon & Ambar', 'Desktop App'].map((l) => (
                <Text key={l} style={{ color: '#3E4A40', fontSize: 14 }}>{l}</Text>
              ))}
            </View>
            <View style={{ minWidth: 160, gap: 8 }}>
              <Text style={{ color: '#171D18', fontSize: 12, fontWeight: '700' }}>DESTEK &amp; YASAL</Text>
              {['Yardım Merkezi', 'Kullanım Şartları', 'Gizlilik Politikası', 'Çerez Tercihleri'].map((l) => (
                <Text key={l} style={{ color: '#3E4A40', fontSize: 14 }}>{l}</Text>
              ))}
            </View>
          </View>
          <View style={{ borderTopWidth: 1, borderTopColor: '#BDCABD', paddingTop: 16, flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <Text style={{ color: '#6E7A6F', fontSize: 12 }}>© 2026 Township Market. Tüm hakları saklıdır.</Text>
            <Text style={{ color: '#6E7A6F', fontSize: 12 }}>Playrix ile bağlantılı değildir.</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}
