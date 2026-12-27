import type { RichValue } from './rich'

export const AYARLARI_ACIN_ITEMS: {
  step: string
  title: string
  label: RichValue
  src: string
  alt: string
  cls: string
}[] = [
  {
    step: '1',
    title: 'Ayarları Açın',
    label: [
      { t: "Telefonunuzda Township'i açın. Sağ üstteki menüden yeşil " },
      { t: 'Ayarlar (Dişli)', bold: true },
      { t: ' ikonuna dokunun.' },
    ],
    src: '/icons/5a08494a-3c3b-53c1-a3d9-76f43fde87cc.png',
    alt: 'Township Ayarlar menüsü',
    cls: 'w-full h-full object-cover object-top',
  },
  {
    step: '2',
    title: 'İlerlemeyi Kaydet',
    label: [
      { t: 'Açılan pencerede sağ taraftaki mavi ' },
      { t: 'İlerlemeyi Kaydet (Save Progress)', bold: true },
      { t: ' butonuna tıklayın.' },
    ],
    src: '/icons/c4eddcc3-07bb-5b04-9ff0-97fba6624f60.png',
    alt: 'İlerlemeyi Kaydet butonu',
    cls: 'w-full h-full object-cover',
  },
  {
    step: '3',
    title: 'Hesabınızı Bağlayın',
    label: [
      { t: 'Size uygun olan ' },
      { t: 'sosyal medya ile giriş', bold: true },
      { t: ' seçeneğine dokunup ilerlemenizi hesabınıza kaydedin.' },
    ],
    src: '/icons/ea743827-d20a-5ebc-b908-fab385a531b1.png',
    alt: 'Sosyal medya ile giriş ekranı',
    cls: 'w-full h-full object-cover',
  },
]
