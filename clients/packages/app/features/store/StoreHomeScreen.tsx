'use client'

import { Text, View, html } from '@tamagui/tailwind'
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
    primary: 'bg-light-primary text-light-on-primary border-light-primary',
    secondary: 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary-container',
    tertiary: 'bg-light-tertiary text-light-on-tertiary border-light-tertiary',
    neutral: 'bg-light-surface text-light-on-surface border-light-outline-variant',
  }[tone || 'neutral']
  return (
    <View className={`absolute top-[8px] left-[8px] px-[8px] py-[4px] rounded-full border ${toneClass}`}>
      <Text className="font-label text-[11px] font-bold">{label}</Text>
    </View>
  )
}

function ProductCard({ p, onAdd }: { p: Product; onAdd: (p: Product) => void }) {
  return (
    <html.article className="flex-1 basis-[240px] min-w-[240px] max-w-[360px] flex flex-col justify-between bg-light-surface border border-light-outline-variant rounded-[8px] p-[16px] gap-[12px]">
      <View className="flex flex-col gap-[12px]">
        <View className="w-full aspect-square bg-light-surface-container-low rounded-[4px] overflow-hidden relative">
          <html.img src={p.image} alt={p.title} className="w-full h-full object-cover" />
          {p.badge ? <Badge label={p.badge} tone={p.badgeTone} /> : null}
        </View>
        <html.header className="flex flex-col gap-[4px]">
          <Text className="font-title text-[16px] leading-[22px] font-bold text-light-on-surface">{p.title}</Text>
          <Text className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">{p.subtitle}</Text>
        </html.header>
      </View>
      <html.footer className="flex items-center justify-between gap-[8px] pt-[12px] border-t border-light-outline-variant">
        <Text className="font-mono text-[18px] font-bold text-light-on-surface tabular-nums">{p.price}</Text>
        <html.button type="button" onClick={() => onAdd(p)} className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-[14px] py-[10px] border border-light-primary">
          <Text className="font-label text-[13px] font-bold text-light-on-primary">Sepete Ekle</Text>
        </html.button>
      </html.footer>
    </html.article>
  )
}

function NavLink({ label, onPress, active }: { label: string; onPress: () => void; active?: boolean }) {
  return (
    <html.button onClick={onPress} className="py-[8px] bg-transparent border-0">
      <Text className={`font-label text-[14px] ${active ? 'font-bold text-light-primary' : 'font-semibold text-light-on-surface-variant'}`}>{label}</Text>
    </html.button>
  )
}

export function StoreHomeScreen({ onOpenCart, onOpenCurrency, onOpenItems, onOpenDepot, onOpenLanding }: Props) {
  const { t } = useTranslation()
  const add = (_p: Product) => onOpenCart()

  return (
    <View className="flex-1 bg-light-surface">
      <html.header className="bg-light-surface border-b-2 border-light-on-surface sticky top-0 z-30">
        <View className="bg-light-surface-container-low border-b border-light-outline-variant">
          <View className="max-w-[1280px] w-full self-center px-[24px] py-[8px] flex-row justify-between gap-[12px] flex-wrap">
            <View className="flex-row gap-[16px] flex-wrap">
              <Text className="font-label text-[12px] font-semibold text-light-on-surface-variant">Masaüstü Uygulaması: <Text className="text-light-primary">v2.4.0 Aktif</Text></Text>
              <Text className="font-label text-[12px] font-semibold text-light-on-surface-variant">7/24 Güvenli Teslimat</Text>
            </View>
            <html.button onClick={onOpenLanding} className="bg-transparent border-0 p-0">
              <Text className="font-label text-[12px] font-semibold text-light-on-surface-variant">Tanıtım &amp; İndirme</Text>
            </html.button>
          </View>
        </View>

        <View className="max-w-[1280px] w-full self-center px-[24px] py-[14px] flex-row items-center justify-between gap-[16px] flex-wrap">
          <html.button onClick={onOpenLanding} className="flex-row items-center gap-[10px] bg-transparent border-0 p-0 text-left">
            <View className="w-[40px] h-[40px] rounded-[8px] bg-light-primary items-center justify-center">
              <Text className="text-light-on-primary font-headline text-[16px] font-extrabold">T</Text>
            </View>
            <View>
              <Text className="font-headline text-[20px] font-extrabold text-light-on-surface">TOWNSHIP</Text>
              <Text className="font-label text-[11px] font-bold tracking-[0.5px] text-light-outline">MARKET</Text>
            </View>
          </html.button>

          <View className="flex-row gap-[12px] items-center flex-wrap">
            <View className="bg-light-surface-container-low border border-light-outline-variant rounded-full px-[12px] py-[8px] min-w-[220px]">
              <Text className="font-body text-[13px] text-light-outline">{t('header.searchPlaceholder')}</Text>
            </View>
            <html.button onClick={onOpenCart} className="inline-flex items-center justify-center rounded-full bg-light-primary px-[16px] py-[10px] border border-light-primary">
              <Text className="font-label text-[13px] font-bold text-light-on-primary">{t('header.cart')} (0)</Text>
            </html.button>
          </View>
        </View>

        <View className="border-t border-light-outline-variant bg-[#FAFCF8]">
          <View className="max-w-[1280px] w-full self-center px-[24px] py-[4px] flex-row gap-[20px] flex-wrap">
            <NavLink label={t('nav.home')} onPress={() => {}} active />
            <NavLink label={t('nav.currencyPacks')} onPress={onOpenCurrency} />
            <NavLink label={t('nav.itemMarket')} onPress={onOpenItems} />
            <NavLink label={t('nav.automationDepot')} onPress={onOpenDepot} />
          </View>
        </View>
      </html.header>

      <html.main className="flex-1 max-w-[1280px] w-full mx-auto px-[24px] py-[32px] flex flex-col gap-[48px]">
        <html.section aria-label="Öne Çıkan Kampanyalar" className="grid grid-cols-1 lg:grid-cols-4 gap-[16px] items-stretch">
          <View className="lg:col-span-3 bg-light-surface-container-low border border-light-outline-variant rounded-[12px] p-[28px] gap-[16px] justify-center">
            <View className="self-start bg-light-surface border border-light-outline-variant rounded-full px-[10px] py-[5px]">
              <Text className="font-label text-[11px] font-bold text-light-primary">GÜVENLİ &amp; HIZLI TESLİMAT</Text>
            </View>
            <Text className="font-headline text-[40px] leading-[44px] font-extrabold tracking-[-0.5px] text-light-on-surface max-w-[620px]">
              {t('landing.heroTitle')}
            </Text>
            <Text className="font-body text-[16px] leading-[24px] text-light-on-surface-variant max-w-[620px]">
              T-Cash, Altın Sikke ve Ambar/Arazi genişletme malzemelerini güvenle alın; teslimatı masaüstü uygulamasıyla köyünüze senkronlayın.
            </Text>
            <View className="flex-row gap-[12px] flex-wrap">
              <html.button onClick={onOpenCurrency} className="inline-flex items-center justify-center rounded-full bg-light-primary px-[20px] py-[14px] border border-light-primary">
                <Text className="font-label text-[14px] font-bold text-light-on-primary">T-Cash &amp; Altın Al</Text>
              </html.button>
              <html.button onClick={onOpenLanding} className="inline-flex items-center justify-center rounded-full bg-light-surface px-[20px] py-[14px] border border-light-outline-variant">
                <Text className="font-label text-[14px] font-bold text-light-on-surface">Desktop App İndir</Text>
              </html.button>
            </View>
          </View>

          <View className="lg:col-span-1 bg-light-primary rounded-[12px] p-[24px] justify-between gap-[16px]">
            <View className="gap-[8px]">
              <Text className="font-label text-[12px] font-bold text-[#D7F5DE]">ÖNE ÇIKAN PAKET</Text>
              <Text className="font-headline text-[28px] leading-[34px] font-extrabold text-light-on-primary">500 T-Cash</Text>
              <Text className="font-body text-[14px] leading-[20px] text-[#E8F5EA]">En çok tercih edilen paket. Köyünüz için hızlı destek.</Text>
            </View>
            <View className="gap-[10px]">
              <Text className="font-headline text-[28px] font-extrabold text-light-on-primary">349,00 TL</Text>
              <html.button onClick={onOpenCurrency} className="self-start inline-flex items-center justify-center rounded-full bg-light-surface px-[16px] py-[12px] border border-light-surface">
                <Text className="font-label text-[13px] font-extrabold text-light-primary">Paketi Gör</Text>
              </html.button>
            </View>
          </View>
        </html.section>

        <html.section className="flex flex-col gap-[16px]">
          <View className="flex-row justify-between items-end gap-[12px] flex-wrap">
            <View className="gap-[4px]">
              <Text className="font-headline text-[22px] leading-[28px] font-extrabold text-light-on-surface">POPÜLER PAKETLER</Text>
              <Text className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">En çok tercih edilen T-Cash ve Altın Sikke paketleri.</Text>
            </View>
            <html.button onClick={onOpenCurrency} className="bg-transparent border-0 p-0">
              <Text className="font-label text-[14px] font-bold text-light-primary">Tüm Paketleri Gör →</Text>
            </html.button>
          </View>
          <View className="flex-row flex-wrap gap-[16px]">
            {featured.map((p) => <ProductCard key={p.id} p={p} onAdd={add} />)}
          </View>
        </html.section>

        <html.section className="flex flex-col gap-[16px]">
          <View className="flex-row justify-between items-end gap-[12px] flex-wrap">
            <View className="gap-[4px]">
              <Text className="font-headline text-[22px] leading-[28px] font-extrabold text-light-on-surface">POPÜLER OYUN İÇİ İTEMLER</Text>
              <Text className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">Ambar büyütme, arazi açma ve maden kazısı için hazır malzeme setleri.</Text>
            </View>
            <html.button onClick={onOpenItems} className="bg-transparent border-0 p-0">
              <Text className="font-label text-[14px] font-bold text-light-primary">Tüm İtemleri Filtrele →</Text>
            </html.button>
          </View>
          <View className="flex-row flex-wrap gap-[16px]">
            {items.map((p) => <ProductCard key={p.id} p={p} onAdd={add} />)}
          </View>
        </html.section>
      </html.main>

      <html.footer className="border-t border-light-outline-variant bg-light-surface py-[32px] mt-[16px]">
        <View className="max-w-[1280px] w-full self-center px-[24px] gap-[20px]">
          <View className="flex-row flex-wrap gap-[24px] justify-between">
            <View className="min-w-[220px] max-w-[360px] gap-[8px]">
              <Text className="font-headline text-[18px] font-extrabold text-light-on-surface">Township Market</Text>
              <Text className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">Township oyuncuları için güvenli T-Cash, Altın ve oyun içi item platformu.</Text>
            </View>
            <View className="min-w-[160px] gap-[8px]">
              <Text className="font-label text-[12px] font-extrabold text-light-on-surface">MAĞAZA</Text>
              <html.button onClick={onOpenCurrency} className="bg-transparent border-0 p-0 text-left"><Text className="font-body text-[14px] text-light-on-surface-variant">T-Cash &amp; Altın Paketleri</Text></html.button>
              <html.button onClick={onOpenItems} className="bg-transparent border-0 p-0 text-left"><Text className="font-body text-[14px] text-light-on-surface-variant">İtem Pazarı</Text></html.button>
              <html.button onClick={onOpenDepot} className="bg-transparent border-0 p-0 text-left"><Text className="font-body text-[14px] text-light-on-surface-variant">Otomasyon &amp; Ambar</Text></html.button>
            </View>
            <View className="min-w-[160px] gap-[8px]">
              <Text className="font-label text-[12px] font-extrabold text-light-on-surface">DESTEK &amp; YASAL</Text>
              <Text className="font-body text-[14px] text-light-on-surface-variant">Yardım Merkezi</Text>
              <Text className="font-body text-[14px] text-light-on-surface-variant">Gizlilik Politikası</Text>
              <Text className="font-body text-[14px] text-light-on-surface-variant">Kullanım Şartları</Text>
            </View>
          </View>
          <View className="border-t border-light-outline-variant pt-[16px] flex-row justify-between gap-[8px] flex-wrap">
            <Text className="font-body text-[12px] text-light-outline">© 2026 Township Market. Tüm hakları saklıdır.</Text>
            <Text className="font-body text-[12px] text-light-outline">Playrix ile bağlantılı değildir.</Text>
          </View>
        </View>
      </html.footer>
    </View>
  )
}
