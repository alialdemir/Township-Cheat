'use client'

import { Image, ScrollView } from 'react-native'
import { Text, View } from '@tamagui/tailwind'
import { useTranslation } from '@repo/ui'

type Product = {
  id: string
  title: string
  subtitle: string
  price: string
  badge?: string
  badgeTone?: 'primary' | 'secondary' | 'tertiary' | 'neutral'
  image: string
}

type Props = {
  onOpenCart: () => void
  onOpenCurrency: () => void
  onOpenItems: () => void
  onOpenDepot: () => void
  onOpenLanding: () => void
}

const featured: Product[] = [
  { id: 'cash-150', title: '150 T-Cash', subtitle: 'Hızlı Başlangıç Paketi', price: '119,00 TL', image: '/images/image_2.png' },
  { id: 'cash-500', title: '500 T-Cash', subtitle: 'En Çok Tercih Edilen • TR/Global', price: '349,00 TL', badge: '%15 İndirim', badgeTone: 'tertiary', image: '/images/image_2.png' },
  { id: 'gold-250k', title: '250.000 Altın Sikke', subtitle: 'Fabrika & Dekorasyon Paketi', price: '189,00 TL', badge: 'Popüler', badgeTone: 'secondary', image: '/images/image_1.png' },
  { id: 'gold-1m', title: '1.000.000 Altın Sikke', subtitle: 'Mega Kasaba Hazinesi', price: '599,00 TL', badge: '%25 Avantaj', badgeTone: 'tertiary', image: '/images/image_1.png' },
]

const items: Product[] = [
  { id: 'barn', title: 'Ambar Yükseltme Seti (10x3)', subtitle: '10 Çekiç + 10 Çivi + 10 Kırmızı Boya', price: '145,00 TL', badge: '30 Parça', badgeTone: 'neutral', image: '/images/image_3.png' },
  { id: 'land', title: 'Arazi Genişletme Seti', subtitle: '15 Kürek + 15 Testere + 15 Balta', price: '165,00 TL', badge: '45 Parça', badgeTone: 'neutral', image: '/images/image_4.png' },
  { id: 'mine', title: 'Maden Kazısı Seti', subtitle: 'Kazma, Dinamit ve Güçlendirici', price: '129,00 TL', badge: 'Hızlı Teslimat', badgeTone: 'neutral', image: '/images/image_3.png' },
  { id: 'mix', title: 'Karma Malzeme Paketi', subtitle: 'Ambar + Arazi için dengeli set', price: '219,00 TL', badge: 'En Uygun', badgeTone: 'secondary', image: '/images/image_4.png' },
]

function Badge({ label, tone = 'neutral' }: { label: string; tone?: Product['badgeTone'] }) {
  const toneClass = {
    primary: 'bg-light-primary border-light-primary',
    secondary: 'bg-light-secondary-container border-light-secondary-container',
    tertiary: 'bg-light-tertiary border-light-tertiary',
    neutral: 'bg-light-surface border-light-outline-variant',
  }[tone || 'neutral']
  const textClass = {
    primary: 'text-light-on-primary',
    secondary: 'text-light-on-secondary-container',
    tertiary: 'text-light-on-tertiary',
    neutral: 'text-light-on-surface',
  }[tone || 'neutral']
  return (
    <View className={`absolute top-2 left-2 px-2 py-1 rounded-full border ${toneClass}`}>
      <Text className={`font-label text-[11px] font-bold ${textClass}`}>{label}</Text>
    </View>
  )
}

function ProductCard({ p, onAdd }: { p: Product; onAdd: (p: Product) => void }) {
  return (
    <View className="flex-1 basis-[240px] min-w-[240px] max-w-[360px] bg-light-surface border border-light-outline-variant rounded-[8px] p-4 gap-3 justify-between">
      <View className="gap-3">
        <View className="w-full aspect-square bg-light-surface-container-low rounded overflow-hidden">
          <Image source={{ uri: p.image }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
          {p.badge ? <Badge label={p.badge} tone={p.badgeTone} /> : null}
        </View>
        <View className="gap-1">
          <Text className="font-title text-[16px] leading-[22px] font-bold text-light-on-surface">{p.title}</Text>
          <Text className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">{p.subtitle}</Text>
        </View>
      </View>
      <View className="flex-row items-center justify-between gap-2 pt-3 border-t border-light-outline-variant">
        <Text className="font-mono text-[18px] font-bold text-light-on-surface tabular-nums">{p.price}</Text>
        <View onPress={() => onAdd(p)} className="items-center justify-center rounded-full bg-light-primary px-[14px] py-[10px] border border-light-primary">
          <Text className="font-label text-[13px] font-bold text-light-on-primary">Sepete Ekle</Text>
        </View>
      </View>
    </View>
  )
}

function NavLink({ label, onPress, active }: { label: string; onPress: () => void; active?: boolean }) {
  return (
    <View onPress={onPress} className="py-2">
      <Text className={`font-label text-[14px] ${active ? 'font-bold text-light-primary' : 'font-semibold text-light-on-surface-variant'}`}>{label}</Text>
    </View>
  )
}

export function StoreHomeScreen({ onOpenCart, onOpenCurrency, onOpenItems, onOpenDepot, onOpenLanding }: Props) {
  const { t } = useTranslation()
  const add = (_p: Product) => onOpenCart()

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFFFF' }} contentContainerStyle={{ minHeight: '100%' }}>
      <View className="bg-light-surface border-b-2 border-light-on-surface">
        <View className="max-w-[1280px] w-full self-center px-6 py-[14px] flex-row items-center justify-between gap-4 flex-wrap">
          <View onPress={onOpenLanding} className="flex-row items-center gap-[10px]">
            <Image source={{ uri: '/images/logo.png' }} style={{ width: 40, height: 40, borderRadius: 8 }} />
            <View>
              <Text className="font-headline text-[20px] font-extrabold text-light-on-surface">TOWNSHIP</Text>
              <Text className="font-label text-[11px] font-bold tracking-[0.5px] text-light-outline">MARKET</Text>
            </View>
          </View>

          <View className="flex-row gap-3 items-center flex-wrap">
            <View className="bg-light-surface-container-low border border-light-outline-variant rounded-full px-3 py-2 min-w-[220px]">
              <Text className="font-body text-[13px] text-light-outline">{t('header.searchPlaceholder')}</Text>
            </View>
            <View onPress={onOpenCart} className="items-center justify-center rounded-full bg-light-primary px-4 py-[10px] border border-light-primary">
              <Text className="font-label text-[13px] font-bold text-light-on-primary">{t('header.cart')} (0)</Text>
            </View>
          </View>
        </View>

        <View className="border-t border-light-outline-variant bg-[#FAFCF8]">
          <View className="max-w-[1280px] w-full self-center px-6 py-1 flex-row gap-5 flex-wrap">
            <NavLink label={t('nav.home')} onPress={() => {}} active />
            <NavLink label={t('nav.currencyPacks')} onPress={onOpenCurrency} />
            <NavLink label={t('nav.itemMarket')} onPress={onOpenItems} />
            <NavLink label={t('nav.automationDepot')} onPress={onOpenDepot} />
          </View>
        </View>
      </View>

      <View className="max-w-[1280px] w-full self-center px-6 py-8 gap-12">
        <View className="flex-row gap-4 flex-wrap items-stretch">
          <View className="flex-[3] basis-[300px] min-w-[300px] bg-light-surface-container-low border border-light-outline-variant rounded-[12px] p-7 gap-4 justify-center">
            <View className="self-start bg-light-surface border border-light-outline-variant rounded-full px-[10px] py-[5px]">
              <Text className="font-label text-[11px] font-bold text-light-primary">GÜVENLİ &amp; HIZLI TESLİMAT</Text>
            </View>
            <Text className="font-headline text-[40px] leading-[44px] font-extrabold tracking-[-0.5px] text-light-on-surface max-w-[620px]">
              {t('landing.heroTitle')}
            </Text>
            <Text className="font-body text-[16px] leading-[24px] text-light-on-surface-variant max-w-[620px]">
              T-Cash, Altın Sikke ve Ambar/Arazi genişletme malzemelerini güvenle alın; teslimatı masaüstü uygulamasıyla köyünüze senkronlayın.
            </Text>
            <View className="flex-row gap-3 flex-wrap">
              <View onPress={onOpenCurrency} className="items-center justify-center rounded-full bg-light-primary px-5 py-[14px] border border-light-primary">
                <Text className="font-label text-[14px] font-bold text-light-on-primary">T-Cash &amp; Altın Al</Text>
              </View>
              <View onPress={onOpenLanding} className="items-center justify-center rounded-full bg-light-surface px-5 py-[14px] border border-light-outline-variant">
                <Text className="font-label text-[14px] font-bold text-light-on-surface">Desktop App İndir</Text>
              </View>
            </View>
          </View>

          <View className="flex-1 basis-[240px] min-w-[240px] bg-light-primary rounded-[12px] p-6 justify-between gap-4">
            <View className="gap-2">
              <Text className="font-label text-[12px] font-bold text-[#D7F5DE]">ÖNE ÇIKAN PAKET</Text>
              <Text className="font-headline text-[28px] leading-[34px] font-extrabold text-light-on-primary">500 T-Cash</Text>
              <Text className="font-body text-[14px] leading-[20px] text-[#E8F5EA]">En çok tercih edilen paket. Köyünüz için hızlı destek.</Text>
            </View>
            <View className="gap-[10px]">
              <Text className="font-headline text-[28px] font-extrabold text-light-on-primary">349,00 TL</Text>
              <View onPress={onOpenCurrency} className="self-start items-center justify-center rounded-full bg-light-surface px-4 py-3 border border-light-surface">
                <Text className="font-label text-[13px] font-extrabold text-light-primary">Paketi Gör</Text>
              </View>
            </View>
          </View>
        </View>

        <View className="gap-4">
          <View className="flex-row justify-between items-end gap-3 flex-wrap">
            <View className="gap-1">
              <Text className="font-headline text-[22px] leading-[28px] font-extrabold text-light-on-surface">POPÜLER PAKETLER</Text>
              <Text className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">En çok tercih edilen T-Cash ve Altın Sikke paketleri.</Text>
            </View>
            <View onPress={onOpenCurrency}><Text className="font-label text-[14px] font-bold text-light-primary">Tüm Paketleri Gör →</Text></View>
          </View>
          <View className="flex-row flex-wrap gap-4">
            {featured.map((p) => <ProductCard key={p.id} p={p} onAdd={add} />)}
          </View>
        </View>

        <View className="gap-4">
          <View className="flex-row justify-between items-end gap-3 flex-wrap">
            <View className="gap-1">
              <Text className="font-headline text-[22px] leading-[28px] font-extrabold text-light-on-surface">POPÜLER OYUN İÇİ İTEMLER</Text>
              <Text className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">Ambar büyütme, arazi açma ve maden kazısı için hazır malzeme setleri.</Text>
            </View>
            <View onPress={onOpenItems}><Text className="font-label text-[14px] font-bold text-light-primary">Tüm İtemleri Filtrele →</Text></View>
          </View>
          <View className="flex-row flex-wrap gap-4">
            {items.map((p) => <ProductCard key={p.id} p={p} onAdd={add} />)}
          </View>
        </View>
      </View>

      <View className="border-t border-light-outline-variant bg-light-surface py-8 mt-4">
        <View className="max-w-[1280px] w-full self-center px-6 gap-5">
          <View className="flex-row flex-wrap gap-6 justify-between">
            <View className="min-w-[220px] max-w-[360px] gap-2">
              <Text className="font-headline text-[18px] font-extrabold text-light-on-surface">Township Market</Text>
              <Text className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">Township oyuncuları için güvenli T-Cash, Altın ve oyun içi item platformu.</Text>
            </View>
            <View className="min-w-[160px] gap-2">
              <Text className="font-label text-[12px] font-extrabold text-light-on-surface">MAĞAZA</Text>
              <View onPress={onOpenCurrency}><Text className="font-body text-[14px] text-light-on-surface-variant">T-Cash &amp; Altın Paketleri</Text></View>
              <View onPress={onOpenItems}><Text className="font-body text-[14px] text-light-on-surface-variant">İtem Pazarı</Text></View>
              <View onPress={onOpenDepot}><Text className="font-body text-[14px] text-light-on-surface-variant">Otomasyon &amp; Ambar</Text></View>
            </View>
            <View className="min-w-[160px] gap-2">
              <Text className="font-label text-[12px] font-extrabold text-light-on-surface">DESTEK &amp; YASAL</Text>
              <Text className="font-body text-[14px] text-light-on-surface-variant">Yardım Merkezi</Text>
              <Text className="font-body text-[14px] text-light-on-surface-variant">Gizlilik Politikası</Text>
              <Text className="font-body text-[14px] text-light-on-surface-variant">Kullanım Şartları</Text>
            </View>
          </View>
          <View className="border-t border-light-outline-variant pt-4 flex-row justify-between gap-2 flex-wrap">
            <Text className="font-body text-[12px] text-light-outline">© 2026 Township Market. Tüm hakları saklıdır.</Text>
            <Text className="font-body text-[12px] text-light-outline">Playrix ile bağlantılı değildir.</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}
