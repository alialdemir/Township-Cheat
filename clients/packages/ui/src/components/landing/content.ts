import type { IconColor } from '@my/ui'
import type { SectionKey } from './types'

export const SECTION_KEYS: SectionKey[] = [
  'how',
  'connect',
  'download',
  'security',
  'faq',
  'township-wiki',
]

export const NAV: [string, SectionKey][] = [
  ['Nasıl Çalışır?', 'how'],
  ['Desktop App', 'connect'],
  ['Güvenlik', 'download'],
  ['SSS', 'faq'],
  ['Township Wiki', 'security'],
]

export const STEPS = [
  {
    icon: 'link',
    title: 'Hesabınızı bağlayın',
    text: 'Telefonunuzdaki oyunu bir sosyal medya hesabına bağlayarak ilerlemenizi güvenceye alın.',
  },
  {
    icon: 'laptop_mac',
    title: 'Bilgisayarınızda hazırlayın',
    text: 'Windows veya macOS bilgisayarınızda aynı hesaba giriş yapıp oyunu tüm cihazlarda tamamen kapatın.',
  },
  {
    icon: 'download_for_offline',
    title: 'Desktop App ile Sync edin',
    text: 'Township Market uygulamasını indirin; hesabınızı otomatik tanısın ve paketlerinizi güvenle aktarsın.',
  },
]

export const SECURITY: { icon: string; color: IconColor; text: string }[] = [
  {
    icon: 'lock',
    color: 'secondary',
    text: 'Sosyal medya şifrenizi veya hesap parolanızı kesinlikle istemiyoruz.',
  },
  {
    icon: 'desktop_windows',
    color: 'primary',
    text: 'Tüm senkronizasyon işlemleri yalnızca resmi uygulama üzerinden yapılır.',
  },
  {
    icon: 'check_circle',
    color: 'primary',
    text: 'Köyünüzün aktarım ve doğrulama durumunu uygulama içinden anlık izlersiniz.',
  },
  {
    icon: 'notifications_active',
    color: 'info',
    text: 'Sync sırasında oyunun hem telefonda hem bilgisayarda kapalı olması gerektiğini hatırlatırız.',
  },
]

export const FAQS: [string, string][] = [
  [
    'Telefonumdaki oyunu bir hesaba bağlamak zorunda mıyım?',
    'Evet, ilerlemenizin kaybolmaması ve uygulamanın köyünüzü tanıyabilmesi için telefonunuzdaki oyunun Facebook veya Apple hesabına bağlı olması gerekir.',
  ],
  [
    'Neden Township Market uygulamasını indirmem gerekiyor?',
    'Uygulama köy verilerinizi otomatik algılar, manuel dosya yükleme ihtiyacını ortadan kaldırır ve depodaki biriken ürünleri güvenli şekilde köyünüze senkronize eder.',
  ],
  [
    'Mac ve Windows dışında kullanabilir miyim?',
    'Şu an Windows 10/11 ve macOS 12+ bilgisayarlarda kullanılabilir. Web ve mobil uygulamalar yakında.',
  ],
  [
    'Oyun hesabımın şifresini vermem gerekiyor mu?',
    'Kesinlikle hayır. Sosyal medya veya mağaza şifrenizi hiçbir aşamada paylaşmazsınız.',
  ],
  [
    'Sync işlemi sırasında oyunum açık kalabilir mi?',
    'Hayır. Sync işlemi yapılırken Township oyununun telefon, tablet ve bilgisayar dahil tüm cihazlarınızda tamamen kapalı olması gerekir.',
  ],
]

export const FOOTER: Record<string, string[]> = {
  MAĞAZA: [
    'Mağaza Ana Sayfası',
    'T-Cash & Altın Paketleri',
    'Otomasyon & Ambar',
    'Desktop App Arayüzü',
  ],
  YASAL: [
    'Hakkımızda',
    'Mesafeli Satış Sözleşmesi',
    'Ön Bilgilendirme Formu',
    'Gizlilik Sözleşmesi',
    'Teslimat ve İade Şartları',
    'Çerez Politikası',
    'Çerez Ayarları',
  ],
}
