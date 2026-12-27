import type { RichValue } from './rich'

export const SECTION_2_ITEMS: { open: boolean; title: string; description: RichValue }[] = [
  {
    open: true,
    title: '1. Township Market nasıl kullanılır?',
    description:
      'Web sitesinden "Ücretsiz İndir" butonuna tıklayıp uygulamayı açmanız yeterlidir. Uygulama bilgisayarınızdaki Township oyununu otomatik bulur; ardından mağazadan aldığınız ürünleri ve ambarınızı tek tıkla köyünüze aktarabilirsiniz.',
  },
  {
    open: false,
    title: '2. Township bilgisayarıma kurulu olmak zorunda mı?',
    description:
      'Evet, aktarım işleminin yapılabilmesi için Township oyununun bilgisayarınızda kurulu olması gerekir. Kurulu değilse uygulama size resmî indirme bağlantısını ve kolay kurulum adımlarını gösterir.',
  },
  {
    open: false,
    title: '3. macOS ve Windows destekleniyor mu?',
    description:
      'Evet, hem Windows 10/11 hem de macOS 12 ve üzeri bilgisayarlar desteklenir. İndirme sırasında bilgisayarınıza uygun sürüm otomatik olarak seçilir.',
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
        t: "Telefonunuzda Township > Ayarlar > İlerlemeyi Kaydet (Save Progress) adımından sosyal medya hesabınızı bağlayın. Ardından bilgisayarınızdaki Township'te aynı hesapla giriş yapın. Adım adım resimli anlatım için ",
      },
      { t: 'Mobil Köy Bağlantısı', href: '/desktop-app-mobile-sync' },
      { t: ' sekmesini açabilirsiniz.' },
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
    description: [
      { t: 'Township bilgisayarınızda henüz kurulu değilse, ' },
      { t: 'Kurulum Kontrolü', href: '/desktop-app-setup' },
      {
        t: ' ekranındaki resmî Playrix bağlantısından oyunu kurup bir kez açın ve ardından "Tekrar Kontrol Et" butonuna basın.',
      },
    ],
  },
]
