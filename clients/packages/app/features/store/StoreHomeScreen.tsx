'use client'

import { Image, Pressable, ScrollView, Text, View } from 'react-native'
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
  const styles = {
    primary: { bg: '#006A38', fg: '#FFFFFF', border: '#006A38' },
    secondary: { bg: '#FE932C', fg: '#663500', border: '#FE932C' },
    tertiary: { bg: '#E21E49', fg: '#FFFFFF', border: '#E21E49' },
    neutral: { bg: '#FFFFFF', fg: '#171D18', border: '#BDCABD' },
  }[tone || 'neutral']
  return (
    <View style={{ position: 'absolute', top: 8, left: 8, backgroundColor: styles.bg, borderColor: styles.border, borderWidth: 1, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 9999 }}>
      <Text style={{ color: styles.fg, fontSize: 11, fontWeight: '700' }}>{label}</Text>
    </View>
  )
}

function ProductCard({ p, onAdd }: { p: Product; onAdd: (p: Product) => void }) {
  return (
    <View style={{ flexGrow: 1, flexBasis: 240, minWidth: 240, maxWidth: 360, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#BDCABD', borderRadius: 8, padding: 16, gap: 12, justifyContent: 'space-between' }}>
      <View style={{ gap: 12 }}>
        <View style={{ width: '100%', aspectRatio: 1, backgroundColor: '#EFF5ED', borderRadius: 4, overflow: 'hidden' }}>
          <Image source={{ uri: p.image }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
          {p.badge ? <Badge label={p.badge} tone={p.badgeTone} /> : null}
        </View>
        <View style={{ gap: 4 }}>
          <Text style={{ color: '#171D18', fontSize: 16, lineHeight: 22, fontWeight: '700' }}>{p.title}</Text>
          <Text style={{ color: '#3E4A40', fontSize: 14, lineHeight: 20 }}>{p.subtitle}</Text>
        </View>
      </View>
      <View style={{ borderTopWidth: 1, borderTopColor: '#BDCABD', paddingTop: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <Text style={{ color: '#171D18', fontSize: 18, fontWeight: '700' }}>{p.price}</Text>
        <Pressable onPress={() => onAdd(p)} style={{ backgroundColor: '#006A38', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 9999 }}>
          <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '700' }}>Sepete Ekle</Text>
        </Pressable>
      </View>
    </View>
  )
}

function NavLink({ label, onPress, active }: { label: string; onPress: () => void; active?: boolean }) {
  return (
    <Pressable onPress={onPress} style={{ paddingVertical: 8 }}>
      <Text style={{ color: active ? '#006A38' : '#3E4A40', fontSize: 14, fontWeight: active ? '700' : '600' }}>{label}</Text>
    </Pressable>
  )
}

export function StoreHomeScreen({ onOpenCart, onOpenCurrency, onOpenItems, onOpenDepot, onOpenLanding }: Props) {
  const { t } = useTranslation()
  const add = (_p: Product) => {
    // Frontend-only placeholder: cart state wiring comes with cart module.
    onOpenCart()
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFFFF' }} contentContainerStyle={{ minHeight: '100%' }}>
      <View style={{ backgroundColor: '#EFF5ED', borderBottomWidth: 1, borderBottomColor: '#BDCABD' }}>
        <View style={{ maxWidth: 1280, width: '100%', alignSelf: 'center', paddingHorizontal: 24, paddingVertical: 8, flexDirection: 'row', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap' }}>
            <Text style={{ color: '#3E4A40', fontSize: 12, fontWeight: '600' }}>Masaüstü Uygulaması: <Text style={{ color: '#006A38' }}>v2.4.0 Aktif</Text></Text>
            <Text style={{ color: '#3E4A40', fontSize: 12, fontWeight: '600' }}>7/24 Güvenli Teslimat</Text>
          </View>
          <Pressable onPress={onOpenLanding}><Text style={{ color: '#3E4A40', fontSize: 12, fontWeight: '600' }}>Tanıtım & İndirme</Text></Pressable>
        </View>
      </View>

      <View style={{ borderBottomWidth: 2, borderBottomColor: '#171D18', backgroundColor: '#FFFFFF' }}>
        <View style={{ maxWidth: 1280, width: '100%', alignSelf: 'center', paddingHorizontal: 24, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <Pressable onPress={onOpenLanding} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: '#006A38', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#FFFFFF', fontWeight: '800', fontSize: 16 }}>T</Text>
            </View>
            <View>
              <Text style={{ color: '#171D18', fontSize: 20, fontWeight: '800' }}>TOWNSHIP</Text>
              <Text style={{ color: '#6E7A6F', fontSize: 11, fontWeight: '700', letterSpacing: 0.5 }}>MARKET</Text>
            </View>
          </Pressable>

          <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <View style={{ backgroundColor: '#EFF5ED', borderWidth: 1, borderColor: '#BDCABD', borderRadius: 9999, paddingHorizontal: 12, paddingVertical: 8 }}>
              <Text style={{ color: '#6E7A6F', fontSize: 13 }}>{t('header.searchPlaceholder')}</Text>
            </View>
            <Pressable onPress={onOpenCart} style={{ backgroundColor: '#006A38', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 9999 }}>
              <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '700' }}>{t('header.cart')} (0)</Text>
            </Pressable>
          </View>
        </View>
        <View style={{ borderTopWidth: 1, borderTopColor: '#BDCABD', backgroundColor: '#FAFCF8' }}>
          <View style={{ maxWidth: 1280, width: '100%', alignSelf: 'center', paddingHorizontal: 24, paddingVertical: 4, flexDirection: 'row', gap: 20, flexWrap: 'wrap' }}>
            <NavLink label={t('nav.home')} onPress={() => {}} active />
            <NavLink label={t('nav.currencyPacks')} onPress={onOpenCurrency} />
            <NavLink label={t('nav.itemMarket')} onPress={onOpenItems} />
            <NavLink label={t('nav.automationDepot')} onPress={onOpenDepot} />
          </View>
        </View>
      </View>

      <View style={{ maxWidth: 1280, width: '100%', alignSelf: 'center', paddingHorizontal: 24, paddingVertical: 32, gap: 48 }}>
        <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap', alignItems: 'stretch' }}>
          <View style={{ flex: 2, minWidth: 300, backgroundColor: '#EFF5ED', borderWidth: 1, borderColor: '#BDCABD', borderRadius: 12, padding: 28, gap: 16, justifyContent: 'center' }}>
            <View style={{ alignSelf: 'flex-start', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#BDCABD', borderRadius: 9999, paddingHorizontal: 10, paddingVertical: 5 }}>
              <Text style={{ color: '#006A38', fontSize: 11, fontWeight: '700' }}>GÜVENLİ &amp; HIZLI TESLİMAT</Text>
            </View>
            <Text style={{ color: '#171D18', fontSize: 40, lineHeight: 44, fontWeight: '800', letterSpacing: -0.5, maxWidth: 620 }}>
              {t('landing.heroTitle')}
            </Text>
            <Text style={{ color: '#3E4A40', fontSize: 16, lineHeight: 24, maxWidth: 620 }}>
              T-Cash, Altın Sikke ve Ambar/Arazi genişletme malzemelerini güvenle alın; teslimatı masaüstü uygulamasıyla köyünüze senkronlayın.
            </Text>
            <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
              <Pressable onPress={onOpenCurrency} style={{ backgroundColor: '#006A38', paddingHorizontal: 20, paddingVertical: 14, borderRadius: 9999 }}>
                <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '700' }}>T-Cash &amp; Altın Al</Text>
              </Pressable>
              <Pressable onPress={onOpenLanding} style={{ borderWidth: 1, borderColor: '#BDCABD', paddingHorizontal: 20, paddingVertical: 14, borderRadius: 9999, backgroundColor: '#FFFFFF' }}>
                <Text style={{ color: '#171D18', fontSize: 14, fontWeight: '700' }}>Desktop App İndir</Text>
              </Pressable>
            </View>
          </View>

          <View style={{ flex: 1, minWidth: 240, backgroundColor: '#006A38', borderRadius: 12, padding: 24, justifyContent: 'space-between', gap: 16 }}>
            <View style={{ gap: 8 }}>
              <Text style={{ color: '#D7F5DE', fontSize: 12, fontWeight: '700' }}>ÖNE ÇIKAN PAKET</Text>
              <Text style={{ color: '#FFFFFF', fontSize: 28, lineHeight: 34, fontWeight: '800' }}>500 T-Cash</Text>
              <Text style={{ color: '#E8F5EA', fontSize: 14, lineHeight: 20 }}>En çok tercih edilen paket. Köyünüz için hızlı destek.</Text>
            </View>
            <View style={{ gap: 10 }}>
              <Text style={{ color: '#FFFFFF', fontSize: 28, fontWeight: '800' }}>349,00 TL</Text>
              <Pressable onPress={onOpenCurrency} style={{ backgroundColor: '#FFFFFF', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 9999, alignSelf: 'flex-start' }}>
                <Text style={{ color: '#006A38', fontSize: 13, fontWeight: '800' }}>Paketi Gör</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, flexWrap: 'wrap' }}>
            <View style={{ gap: 4 }}>
              <Text style={{ color: '#171D18', fontSize: 22, lineHeight: 28, fontWeight: '800' }}>POPÜLER PAKETLER</Text>
              <Text style={{ color: '#3E4A40', fontSize: 14, lineHeight: 20 }}>En çok tercih edilen T-Cash ve Altın Sikke paketleri.</Text>
            </View>
            <Pressable onPress={onOpenCurrency}><Text style={{ color: '#006A38', fontSize: 14, fontWeight: '700' }}>Tüm Paketleri Gör →</Text></Pressable>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
            {featured.map((p) => <ProductCard key={p.id} p={p} onAdd={add} />)}
          </View>
        </View>

        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, flexWrap: 'wrap' }}>
            <View style={{ gap: 4 }}>
              <Text style={{ color: '#171D18', fontSize: 22, lineHeight: 28, fontWeight: '800' }}>POPÜLER OYUN İÇİ İTEMLER</Text>
              <Text style={{ color: '#3E4A40', fontSize: 14, lineHeight: 20 }}>Ambar büyütme, arazi açma ve maden kazısı için hazır malzeme setleri.</Text>
            </View>
            <Pressable onPress={onOpenItems}><Text style={{ color: '#006A38', fontSize: 14, fontWeight: '700' }}>Tüm İtemleri Filtrele →</Text></Pressable>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
            {items.map((p) => <ProductCard key={p.id} p={p} onAdd={add} />)}
          </View>
        </View>
      </View>

      <View style={{ borderTopWidth: 1, borderTopColor: '#BDCABD', backgroundColor: '#FFFFFF', paddingVertical: 32, marginTop: 16 }}>
        <View style={{ maxWidth: 1280, width: '100%', alignSelf: 'center', paddingHorizontal: 24, gap: 20 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 24, justifyContent: 'space-between' }}>
            <View style={{ minWidth: 220, maxWidth: 360, gap: 8 }}>
              <Text style={{ color: '#171D18', fontSize: 18, fontWeight: '800' }}>Township Market</Text>
              <Text style={{ color: '#3E4A40', fontSize: 14, lineHeight: 20 }}>Township oyuncuları için güvenli T-Cash, Altın ve oyun içi item platformu.</Text>
            </View>
            <View style={{ minWidth: 160, gap: 8 }}>
              <Text style={{ color: '#171D18', fontSize: 12, fontWeight: '800' }}>MAĞAZA</Text>
              <Pressable onPress={onOpenCurrency}><Text style={{ color: '#3E4A40', fontSize: 14 }}>T-Cash &amp; Altın Paketleri</Text></Pressable>
              <Pressable onPress={onOpenItems}><Text style={{ color: '#3E4A40', fontSize: 14 }}>İtem Pazarı</Text></Pressable>
              <Pressable onPress={onOpenDepot}><Text style={{ color: '#3E4A40', fontSize: 14 }}>Otomasyon &amp; Ambar</Text></Pressable>
            </View>
            <View style={{ minWidth: 160, gap: 8 }}>
              <Text style={{ color: '#171D18', fontSize: 12, fontWeight: '800' }}>DESTEK &amp; YASAL</Text>
              <Text style={{ color: '#3E4A40', fontSize: 14 }}>Yardım Merkezi</Text>
              <Text style={{ color: '#3E4A40', fontSize: 14 }}>Gizlilik Politikası</Text>
              <Text style={{ color: '#3E4A40', fontSize: 14 }}>Kullanım Şartları</Text>
            </View>
          </View>
          <View style={{ borderTopWidth: 1, borderTopColor: '#BDCABD', paddingTop: 16, flexDirection: 'row', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
            <Text style={{ color: '#6E7A6F', fontSize: 12 }}>© 2026 Township Market. Tüm hakları saklıdır.</Text>
            <Text style={{ color: '#6E7A6F', fontSize: 12 }}>Playrix ile bağlantılı değildir.</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}
