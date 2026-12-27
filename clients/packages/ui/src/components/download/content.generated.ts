import type { IconColor, IconProps } from '../core'
import type { RichValue } from './rich'

export const HERO_TOWNSHIP_ICIN_IHTIYACINIZ_ITEMS: { label: string }[] = [
  { label: 'Otomatik Sistem Algılama' },
  { label: 'Tek Tıkla Kurulum' },
  { label: 'Otomatik Köy Tanıma' },
]

export const HOW_IT_WORKS_ITEMS: {
  step: string
  icon: IconProps['name']
  title: string
  description: string
}[] = [
  {
    step: '1',
    icon: 'download',
    title: 'Ücretsiz İndirin',
    description:
      'Sayfa bilgisayarınızın Windows veya macOS olduğunu otomatik algılar. Tek butona basarak kurulum dosyasını indirin.',
  },
  {
    step: '2',
    icon: 'radar',
    title: 'Uygulama Otomatik Kontrol Etsin',
    description:
      "Desktop App açıldığında bilgisayarınızda Township'in kurulu olup olmadığını kendisi kontrol eder; kuruluysa doğrudan ana ekrana geçer.",
  },
  {
    step: '3',
    icon: 'sync',
    title: 'Hemen Kullanın',
    description:
      'Köyünüz otomatik tanınır. Aldığınız paketleri ve ürünleri tek tıkla köyünüze aktarın; mobil köyünüzü bağlamak isterseniz uygulama içi rehber her zaman elinizin altında.',
  },
]

export const DOWNLOAD_TOWNSHIP_MARKET_DESKTOP_ITEMS: { icon: IconProps['name']; label: string }[] =
  [
    { icon: 'sync', label: 'Otomatik Köy Algılama' },
    { icon: 'inventory_2', label: 'Ambar & Extra Üretim Desteği' },
    { icon: 'shield', label: '256-Bit Şifreli Aktarım' },
  ]

export const SECURITY_ITEMS: { icon: IconProps['name']; color: IconColor; description: string }[] =
  [
    {
      icon: 'lock',
      color: 'secondary',
      description: 'Sosyal medya şifrenizi veya hesap parolanızı kesinlikle istemiyoruz.',
    },
    {
      icon: 'desktop_windows',
      color: 'primary',
      description:
        'Tüm senkronizasyon işlemleri yalnızca resmi Township Market Desktop App üzerinden yapılır.',
    },
    {
      icon: 'check_circle',
      color: 'primary',
      description: 'Köyünüzün aktarım ve doğrulama durumunu uygulama içinden anlık izlersiniz.',
    },
    {
      icon: 'notifications_active',
      color: 'info',
      description:
        'Aktarım sırasında oyunun diğer cihazlarda kapalı olması gerektiğinde uygulama sizi otomatik uyarır.',
    },
  ]

export const FAQ_ITEMS: { open: boolean; title: string; description: RichValue }[] = [
  {
    open: true,
    title: '1. Township Market nasıl kullanılır?',
    description:
      'Sayfadaki "Ücretsiz İndir" butonuna tıklayarak uygulamayı bilgisayarınıza indirin ve açın. Desktop App bilgisayarınızdaki oyunu otomatik bulur; ardından mağazadan aldığınız ürünleri ve ambarınızı tek tıkla köyünüze aktarabilirsiniz.',
  },
  {
    open: false,
    title: '2. Township bilgisayarıma kurulu olmak zorunda mı?',
    description:
      'Evet, aktarım işleminin yapılabilmesi için Township oyununun bilgisayarınızda kurulu olması gerekir. Kurulu değilse uygulama açıldığında size resmî indirme bağlantısını ve kolay kurulum adımlarını gösterir.',
  },
  {
    open: false,
    title: '3. macOS ve Windows destekleniyor mu?',
    description:
      'Evet, hem Windows 10/11 hem de macOS 12 ve üzeri bilgisayarlar desteklenir. İndirme butonuna bastığınızda bilgisayarınıza uygun sürüm otomatik olarak indirilir.',
  },
  {
    open: false,
    title: '4. Telefon veya tabletimdeki köyümü kullanabilir miyim?',
    description:
      "Evet. Telefon veya tabletinizdeki köyünüzü oyun içi Ayarlar üzerinden bir hesaba bağlayıp aynı hesapla bilgisayarınızdaki Township'e giriş yaptığınızda mobil köyünüzü bilgisayardan da yönetebilirsiniz.",
  },
  {
    open: false,
    title: '5. Mobil köyümü bilgisayara nasıl bağlarım?',
    description: [
      {
        t: "Telefonunuzda Township > Ayarlar > İlerlemeyi Kaydet (Save Progress) adımından sosyal medya hesabınızı bağlayın. Ardından bilgisayarınızdaki Township'te aynı hesapla giriş yapın. Detaylı resimli anlatıma ",
      },
      { t: 'Mobil Köy Bağlantısı Rehberi', href: '/desktop-app-mobile-sync' },
      { t: ' sayfasından ulaşabilirsiniz.' },
    ],
  },
  {
    open: false,
    title: '6. Township hesabımı nasıl bağlarım?',
    description:
      'Oyun içindeki sağ üst menüden yeşil Ayarlar (Dişli) simgesine dokunun, açılan pencerede sağ taraftaki mavi İlerlemeyi Kaydet butonuna basın ve size uygun giriş seçeneğiyle ilerlemenizi kaydedin.',
  },
  {
    open: false,
    title: '7. Township Market güvenli mi?',
    description:
      'Evet. Sizden hiçbir zaman sosyal medya veya oyun şifreniz istenmez. Tüm aktarımlar bilgisayarınızdaki resmî Desktop App üzerinden şifreli şekilde yapılır.',
  },
  {
    open: false,
    title: '8. Oyunu bulamazsa ne yapmalıyım?',
    description:
      'Township bilgisayarınızda henüz kurulu değilse, uygulama içindeki resmî Playrix indirme bağlantısından oyunu kurup bir kez açın ve ardından "Tekrar Kontrol Et" butonuna basın.',
  },
]
