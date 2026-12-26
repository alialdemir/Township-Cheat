'use client'

import { useEffect, useRef, useState, type ComponentProps, type ReactNode, type Ref, type RefObject } from 'react'
import { Image, useTheme, } from 'tamagui'
import { View, Text } from '@tamagui/tailwind'
import { Linking, useWindowDimensions } from 'react-native'

const NAV: [string, SectionKey][] = [
  ['Nasıl Çalışır?', 'how'],
  ['Kolay Bağlantı', 'connect'],
  ['Desktop App', 'download'],
  ['Güvenlik', 'security'],
  ['Yardım', 'faq'],
]

const STEPS = [
  { icon: 'link', title: 'Hesabınızı bağlayın', text: 'Telefonunuzdaki oyunu bir sosyal medya hesabına bağlayarak ilerlemenizi güvenceye alın.' },
  { icon: 'laptop_mac', title: 'Bilgisayarınızda hazırlayın', text: 'Windows veya macOS bilgisayarınızda aynı hesaba giriş yapıp oyunu tüm cihazlarda tamamen kapatın.' },
  { icon: 'download_for_offline', title: 'Desktop App ile Sync edin', text: 'Township Market uygulamasını indirin; hesabınızı otomatik tanısın ve paketlerinizi güvenle aktarsın.' },
]

const SECURITY = [
  { icon: 'lock', color: 'secondary', text: 'Sosyal medya şifrenizi veya hesap parolanızı kesinlikle istemiyoruz.' },
  { icon: 'desktop_windows', color: 'primary', text: 'Tüm senkronizasyon işlemleri yalnızca resmi uygulama üzerinden yapılır.' },
  { icon: 'check_circle', color: 'primary', text: 'Köyünüzün aktarım ve doğrulama durumunu uygulama içinden anlık izlersiniz.' },
  { icon: 'notifications_active', color: 'info', text: 'Sync sırasında oyunun hem telefonda hem bilgisayarda kapalı olması gerektiğini hatırlatırız.' },
]

const FAQS = [
  ['Telefonumdaki oyunu bir hesaba bağlamak zorunda mıyım?', 'Evet, ilerlemenizin kaybolmaması ve uygulamanın köyünüzü tanıyabilmesi için telefonunuzdaki oyunun Facebook veya Apple hesabına bağlı olması gerekir.'],
  ['Neden Township Market uygulamasını indirmem gerekiyor?', 'Uygulama köy verilerinizi otomatik algılar, manuel dosya yükleme ihtiyacını ortadan kaldırır ve depodaki biriken ürünleri güvenli şekilde köyünüze senkronize eder.'],
  ['Mac ve Windows dışında kullanabilir miyim?', 'Şu an Windows 10/11 ve macOS 12+ bilgisayarlarda kullanılabilir. Web ve mobil uygulamalar yakında.'],
  ['Oyun hesabımın şifresini vermem gerekiyor mu?', 'Kesinlikle hayır. Sosyal medya veya mağaza şifrenizi hiçbir aşamada paylaşmazsınız.'],
  ['Sync işlemi sırasında oyunum açık kalabilir mi?', 'Hayır. Sync işlemi yapılırken Township oyununun telefon, tablet ve bilgisayar dahil tüm cihazlarınızda tamamen kapalı olması gerekir.'],
]

const FOOTER = {
  'MAĞAZA': ['Mağaza Ana Sayfası', 'T-Cash & Altın Paketleri', 'Otomasyon & Ambar', 'Desktop App Arayüzü'],
  'YASAL': ['Hakkımızda', 'Mesafeli Satış Sözleşmesi', 'Ön Bilgilendirme Formu', 'Gizlilik Sözleşmesi', 'Teslimat ve İade Şartları', 'Çerez Politikası', 'Çerez Ayarları'],
}

type BoxProps = ComponentProps<typeof View>

const XStack = ({ className = '', ...props }: BoxProps) => <View className={`flex-row ${className}`} {...props} />
const YStack = ({ className = '', ...props }: BoxProps) => <View className={`flex-col ${className}`} {...props} />
const TYPE = {
  'display-lg': 'font-heading text-display-lg-mobile md:text-display-lg md:leading-[55px] font-bold tracking-[-0.5px] md:tracking-[-1px]',
  'headline-lg': 'font-heading text-headline-lg font-bold tracking-[-0.5px]',
  'headline-md': 'font-heading text-headline-md font-bold tracking-[-0.3px]',
  'title-lg': 'font-heading text-title-lg font-bold tracking-[-0.2px]',
  'title-md': 'font-body text-title-md font-semibold',
  'body-lg': 'font-body text-body-lg',
  'body-md': 'font-body text-body-md',
  'label-lg': 'font-body text-label-lg font-semibold',
  'label-md': 'font-body text-label-md font-semibold tracking-[0.2px]',
  'label-sm': 'font-body text-label-sm font-semibold tracking-[0.3px]',
  mono: 'font-mono text-label-sm font-semibold tracking-[0.3px]',
}

type TProps = ComponentProps<typeof Text> & { v?: keyof typeof TYPE }

const T = ({ v = 'body-md', className = '', ...props }: TProps) => (
  <Text className={`text-on-surface ${TYPE[v]} ${className}`} {...props} />
)

type IconProps = { name: string; size?: number; color?: string }

const Icon = ({ name, size = 16, color = 'on-surface' }: IconProps) => (
  <Text aria-hidden className={`text-${color}`} style={{ fontFamily: "'Material Symbols Outlined'", fontSize: size, lineHeight: `${size}px`, width: size, overflow: 'hidden' }}>{name}</Text>
)

const Pressable = ({ className = '', ...props }: BoxProps) => (
  <View role="button" tabIndex={0} className={`press:opacity-80 ${className}`} style={{ cursor: 'pointer' }} {...props} />
)

type Variant = 'primary' | 'secondary' | 'outline'
type Size = 'sm' | 'lg' | 'block'
type SectionKey = 'how' | 'connect' | 'download' | 'security' | 'faq'

const VARIANTS: Record<Variant, { box: string; color: string }> = {
  primary: { box: 'bg-primary border-primary hover:bg-primary-container', color: 'on-primary' },
  secondary: { box: 'bg-secondary-container border-outline-variant hover:opacity-90', color: 'on-surface' },
  outline: { box: 'bg-surface-container-low border-outline-variant hover:bg-surface-container', color: 'on-surface' },
}

const SIZES: Record<Size, { box: string; type: keyof typeof TYPE }> = {
  sm: { box: 'rounded-full px-5 py-[9px]', type: 'label-md' },
  lg: { box: 'rounded-full px-6 py-[11px]', type: 'label-lg' },
  block: { box: 'rounded-card px-5 py-[15px]', type: 'label-md' },
}

type ButtonProps = {
  icon?: string
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
  selected?: boolean
  onPress: () => void
}

const Button = ({ icon, children, variant = 'primary', size = 'lg', className = '', selected, onPress }: ButtonProps) => {
  const { box, color } = VARIANTS[variant]
  const theme = useTheme()
  const ring = selected ? { outlineStyle: 'solid' as const, outlineWidth: 2, outlineOffset: 2, outlineColor: theme.primary?.val } : undefined
  return (
    <Pressable onPress={onPress} aria-pressed={selected} style={{ cursor: 'pointer', ...ring }} className={`flex-row items-center justify-center gap-gutter-sm border ${box} ${SIZES[size].box} ${className}`}>
      {icon && <Icon name={icon} color={color} />}
      <T v={SIZES[size].type} className={`text-${color}`}>{children}</T>
    </Pressable>
  )
}

type RefProps = { sectionRef: Ref<any> }
type GoToProps = { goTo: (key: SectionKey) => void }
type SelectProps = { onSelect: (file: string) => void }

const NumberBadge = ({ n, size = 36 }: { n: number; size?: number }) => (
  <View className="items-center justify-center rounded-full bg-primary" style={{ width: size, height: size }}>
    <T v="label-md" className="font-mono tabular-nums text-on-primary">{n}</T>
  </View>
)

const Card = ({ className = '', ...props }: BoxProps) => (
  <YStack className={`bg-surface border border-outline-variant rounded-card p-6 ${className}`} {...props} />
)

type SectionProps = {
  className?: string
  gap?: string
  sectionRef?: Ref<any>
  children: ReactNode
}

const Section = ({ className = '', gap = 'gap-6', sectionRef, children }: SectionProps) => (
  <View ref={sectionRef} className={`w-full border-b border-outline-variant px-page-margin py-gutter-xl ${className}`}>
    <YStack className={`w-full max-w-[1232px] mx-auto ${gap}`}>{children}</YStack>
  </View>
)

type HeadingProps = {
  eyebrow?: string
  title: string
  subtitle: string
  small?: boolean
}

const Heading = ({ eyebrow, title, subtitle, small }: HeadingProps) => (
  <YStack className={`items-center ${eyebrow ? 'gap-2' : 'gap-1'}`}>
    {eyebrow && <T v="label-sm" className="text-primary tracking-[0.6px]">{eyebrow}</T>}
    <T role="heading" v={small ? 'headline-md' : 'headline-lg'} className="text-center">{title}</T>
    <T className="text-center text-on-surface-variant">{subtitle}</T>
  </YStack>
)

const Logo = () => (
  <XStack className="items-center gap-[10px] shrink">
    <Image src="/icons/logo.png" width={40} height={40} alt="Township Market" />
    <YStack className="shrink">
      <T v="title-lg" className="leading-[18px]">TOWNSHIP MARKET</T>
      <T v="label-sm" className="text-on-surface-variant">Oyun İçi Mağaza</T>
    </YStack>
  </XStack>
)

type NavLinkProps = {
  label: string
  onPress?: () => void
  active?: boolean
}

const NavLink = ({ label, onPress, active }: NavLinkProps) => (
  <Pressable onPress={onPress}>
    <T v="label-md" className={`${active ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}>{label}</T>
  </Pressable>
)

const HeaderDownload = ({ onPress }: { onPress: () => void }) => (
  <>
    <View className="sm:hidden">
      <Button icon="download" size="sm" onPress={onPress}>İndir</Button>
    </View>
    <View className="hidden sm:flex">
      <Button icon="download" size="sm" onPress={onPress}>Desktop App İndir</Button>
    </View>
  </>
)

const Header = ({ goTo }: GoToProps) => (
  <View className="w-full bg-surface border-b border-outline-variant px-page-margin py-[14px]" style={{ position: 'sticky', top: 0, zIndex: 30 }}>
    <XStack className="w-full max-w-[1232px] mx-auto items-center justify-between gap-3">
      <Logo />
      <XStack className="hidden lg:flex gap-4 xl:gap-6">
        {NAV.map(([label, key]) => <NavLink key={key} label={label} onPress={() => goTo(key)} />)}
        <NavLink label="Mağaza Vitrin" active />
      </XStack>
      <HeaderDownload onPress={() => goTo('download')} />
    </XStack>
  </View>
)

const Feature = ({ children }: { children: ReactNode }) => (
  <XStack className="items-center gap-2">
    <Icon name="check" color="primary" />
    <T v="label-md">{children}</T>
  </XStack>
)

const HeroVisual = () => (
  <YStack className="w-full rounded-card border border-outline-variant bg-surface-container-low p-3">
    <View className="w-full rounded-sm overflow-hidden bg-surface" style={{ aspectRatio: 1.6 }}>
      <Image src="/icons/hero.jpg" width="100%" height="100%" objectFit="cover" alt="Township Market Desktop" />
    </View>
    <XStack className="pt-3 px-1 justify-between items-center flex-wrap gap-2">
      <T v="title-md">Township Market Desktop v2.4</T>
      <T v="mono" className="tabular-nums text-primary">Windows 10/11 • macOS 12+</T>
    </XStack>
  </YStack>
)

const Hero = ({ goTo }: GoToProps) => (
  <Section className="bg-surface">
    <YStack className="lg:flex-row gap-8 items-center">
      <YStack className="w-full lg:flex-1 gap-5">
        <View className="self-start rounded-full border border-outline-variant bg-surface-container-low px-3 py-1">
          <T v="label-sm" className="text-primary">Windows & macOS Uygulaması v2.4</T>
        </View>
        <T role="heading" v="display-lg">
          Township için ihtiyacınız olan her şey!
        </T>
        <T v="body-lg" className="text-on-surface-variant">
          Township deneyiminizi kolaylaştırın. Uygulamamızı bilgisayarınıza indirin, hesabınızı güvenle
          bağlayın ve tüm mağaza paketlerini tek tıkla köyünüze senkronize edin.
        </T>
        <XStack className="gap-3 flex-wrap">
          <Button icon="desktop_windows" onPress={() => goTo('download')}>Desktop App İndir</Button>
          <Button variant="outline" onPress={() => goTo('how')}>Adımları İncele</Button>
        </XStack>
        <T className="text-on-surface-variant">Resmi uygulama üzerinden güvenli bağlantı. İlk kez kuracaksanız aşağıdaki adımları izleyin.</T>
        <XStack className="gap-5 flex-wrap">
          <Feature>Kolay kurulum</Feature>
          <Feature>Adım adım anlatım</Feature>
          <Feature>Otomatik Sync</Feature>
        </XStack>
      </YStack>
      <View className="w-full lg:flex-1">
        <HeroVisual />
      </View>
    </YStack>
  </Section>
)

const StepCard = ({ n, icon, title, text }: { n: number; icon: string; title: string; text: string }) => (
  <Card className="w-full md:flex-1 gap-3">
    <XStack className="items-center justify-between">
      <NumberBadge n={n} />
      <Icon name={icon} size={18} color="on-surface-variant" />
    </XStack>
    <T v="title-md">{title}</T>
    <T className="text-on-surface-variant">{text}</T>
  </Card>
)

const HowItWorks = ({ sectionRef }: RefProps) => (
  <Section sectionRef={sectionRef} className="bg-surface-container-low">
    <Heading eyebrow="NASIL ÇALIŞIR?" title="Karmaşık işlemlerle uğraşmayın" subtitle="Size gösterdiğimiz adımları takip edin. Bilgisayar kullanma konusunda uzman olmanıza gerek yok." />
    <YStack className="md:flex-row gap-4">
      {STEPS.map((step, i) => <StepCard key={step.title} n={i + 1} {...step} />)}
    </YStack>
  </Section>
)

const ConnectQuestion = ({ onDownload, onSelect }: { onDownload: () => void, onSelect: (linked: boolean) => void }) => {
  const [linked, setLinked] = useState<boolean | null>(null)
  return (
    <Card className="bg-surface-container-low gap-2">
      <T v="title-md">1. Telefonunuzdaki oyun bir hesaba bağlı mı?</T>
      <T className="text-on-surface-variant">Oyununuz daha önce bir sosyal medya hesabına bağlandıysa ilk işlemi tekrar yapmanıza gerek yok.</T>
      <YStack className="sm:flex-row gap-3 mt-2">
        <Button icon="check" variant="secondary" size="block" className="sm:flex-1" selected={linked === true} onPress={() => {
          setLinked(true)
          onSelect(true)
          onDownload()
        }}>Evet, bağlı</Button>
        <Button icon="smartphone" size="block" className="sm:flex-1" selected={linked === false} onPress={() => {
          setLinked(false)
          onSelect(false)
        }}>Hayır, bağlı değil</Button>
      </YStack>
    </Card>
  )
}

const B = ({ children }: { children: ReactNode }) => (
  <Text className="font-body text-body-md font-bold text-on-surface-variant">{children}</Text>
)

const GameShot = ({ src, alt }: { src: string; alt: string }) => (
  <View className="w-full mt-auto rounded-sm border border-outline-variant bg-surface-container-low overflow-hidden" style={{ aspectRatio: 1.6 }}>
    <Image src={src} width="100%" height="100%" objectFit="cover" alt={alt} />
  </View>
)

const PhoneStep = ({ n, title, image, children }: { n: number; title: string; image: string; children: ReactNode }) => (
  <Card className="w-full lg:flex-1 gap-3">
    <XStack className="items-center gap-3">
      <NumberBadge n={n} size={40} />
      <T v="title-md" className="flex-1">{title}</T>
    </XStack>
    <T className="text-on-surface-variant mb-1">{children}</T>
    <GameShot src={image} alt={title} />
  </Card>
)
const ConnectGame = ({
  sectionRef,
  onDownload,
}: RefProps & { onDownload: () => void }) => {
  const [linked, setLinked] = useState<boolean | null>(true)

  const onSelect = (linked: boolean) => {
    setLinked(linked)
  }

  return (
    <Section sectionRef={sectionRef} className="bg-surface">
      <Heading
        eyebrow="KOLAY BAĞLANTI"
        title="Oyununuzu bağlayın"
        subtitle="Birkaç basit adımda oyununuzu tanıtalım. Endişelenmeyin, her aşamada size yardımcı olacağız."
      />

      <ConnectQuestion onDownload={onDownload} onSelect={onSelect} />

      {!linked ? (
        <>
          <Heading
            small
            title="Telefonunuzdaki oyunu hazırlayın"
            subtitle="Oyundan Ayarlar menüsüne girip İlerlemeyi Kaydet(Save Progress) üzerinden sosyal medya hesabınızı bağlayın. Bu işlemi yalnızca bir kez yapmanız yeterlidir."
          />

          <YStack className="lg:flex-row gap-5">
            <PhoneStep
              n={1}
              title="Ayarlar menüsünü açın"
              image="/icons/settings-menu.png"
            >
              Telefonunuzda Township oyununu açın. Sağ üstteki mavi menü
              simgesine basın ve açılan çubuktan yeşil{' '}
              <B>Ayarlar (Dişli)</B> ikonuna dokunun.
            </PhoneStep>

            <PhoneStep
              n={2}
              title={'"Save Progress"e tıklayın'}
              image="/icons/settings.png"
            >
              Açılan <B>Ayarlar</B> penceresinde sağ taraftaki mavi <B> İlerlemeyi Kaydet (Save Progress) </B>butonuna tıklayın.
            </PhoneStep>

            <PhoneStep
              n={3}
              title="Sosyal medya hesabına bağlayın"
              image="/icons/save-process.png"
            >
              Karşınıza gelen ekranda size uygun olan <B>sosyal medya ile giriş</B> seçeneğine tıklayıp hesabınıza bağlanarak ilerlemenizi kaydedin.
            </PhoneStep>
          </YStack>

          <Card className="bg-surface-container-low flex-row items-center gap-4 p-5">
            <NumberBadge n={4} size={40} />

            <YStack className="flex-1">
              <T v="title-md">Telefonunuzdaki oyunu kapatın</T>
              <T className="text-on-surface-variant">
                Sosyal medya bağlantısını tamamladıktan sonra, senkronizasyon
                çakışması olmaması için telefonunuzdaki ve diğer cihazlardaki
                Township oyununu tamamen kapatın.
              </T>
            </YStack>
          </Card>
        </>
      ) : null}
    </Section>
  )
}

const Warning = () => (
  <YStack className="rounded-card border-2 border-secondary bg-surface p-5 gap-2">
    <XStack className="items-center gap-2">
      <Icon name="warning" size={18} color="secondary" />
      <T v="title-md" className="text-secondary">Şu an Windows ve macOS</T>
    </XStack>
    <T>İndirme için Windows 10/11 veya macOS 12+ işletim sistemine sahip bir bilgisayar gerekir. Web ve mobil uygulamalar yakında.</T>
  </YStack>
)

const TownshipDownloadWarning = () => {
  const { width } = useWindowDimensions();
  const isWide = width >= 1024;

  const openLink = () => {
    Linking.openURL('https://playrix.com/games/township');
  };

  return (
    <Card
      style={{
        borderWidth: 1,
        borderColor: '$borderColor',
        backgroundColor: '$surface',
        padding: 24,
        gap: 16,
        width: '100%',
        flexDirection: isWide ? 'row' : 'column',
        alignItems: isWide ? 'center' : 'stretch',
      }}
    >
      <YStack
        style={{
          width: '100%',
          flex: isWide ? 17 : undefined,
          minWidth: 0,
          gap: 12,
        }}
      >
        <XStack
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Icon name="warning" size={20} color="primary" />

          <T v="title-md">
            Bilgisayarınızda Township kurulu değil mi?
          </T>
        </XStack>

        <T
          style={{
            color: '$onSurfaceVariant',
          }}
        >
          Desktop App'in köyünüzü tanıyabilmesi için Township oyununu
          resmi Playrix sayfasından bilgisayarınıza indirip aynı sosyal
          medya hesabıyla bir kez giriş yapmanız gerekir.
        </T>
      </YStack>

      <YStack
        style={{
          width: '100%',
          flex: isWide ? 5 : undefined,
          minWidth: 0,
          justifyContent: 'center',
        }}
      >
        <Pressable
          onPress={openLink}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            width: '100%',
            borderRadius: 12,
            borderWidth: 1,
            borderColor: '$primary',
            backgroundColor: '$surface',
            paddingHorizontal: 20,
            paddingVertical: 14,
          }}
        >
          <Icon name="open_in_new" size={18} color="primary" />

          <T
            v="label-lg"
            style={{
              color: '$primary',
              textAlign: 'center',
            }}
          >
            Township Oyununu İndir
          </T>
        </Pressable>
      </YStack>
    </Card>
  );
};

const AppPerk = ({ icon, children }: { icon: string; children: ReactNode }) => (
  <XStack className="items-center gap-[6px]">
    <Icon name={icon} color="primary" />
    <T v="label-sm">{children}</T>
  </XStack>
)

type DownloadTownshipButtonProps = {
  onPress: () => void;
};



const DownloadButton = ({ icon, label, size, variant = 'primary', onPress }: DownloadButtonProps) => {
  const { box, color } = VARIANTS[variant]
  return (
    <Pressable onPress={onPress} className={`flex-row items-center justify-between gap-3 rounded-full border px-5 py-[13px] ${box}`}>
      <XStack className="items-center gap-[10px] shrink">
        <Icon name={icon} size={18} color={color} />
        <T v="label-md" className={`shrink text-${color}`}>{label}</T>
      </XStack>
      <T v="mono" className={`tabular-nums text-${color}`}>{size}</T>
    </Pressable>
  )
}

const DownloadCard = ({ onSelect }: SelectProps) => (
  <Card className="border-2 border-primary p-8 gap-6 lg:flex-row lg:items-center">
    <YStack className="w-full lg:flex-[7] gap-3">
      <XStack className="items-center gap-2 flex-wrap">
        <XStack className="items-center gap-1 rounded-full border border-outline-variant bg-surface-container-low px-3 py-1">
          <Icon name="verified" color="primary" />
          <T v="label-sm" className="text-primary">Resmi Desktop App • v2.4.1</T>
        </XStack>
        <T v="mono" className="tabular-nums text-on-surface-variant">SHA-256 Doğrulanmış</T>
      </XStack>
      <T v="headline-md">Township Market Uygulaması</T>
      <T className="text-on-surface-variant">Uygulamayı bilgisayarınıza kurduğunuzda oyun verileriniz otomatik algılanır, mağaza paketleri ve otomasyon deposu tek tıkla köyünüze aktarılır.</T>
      <XStack className="gap-4 flex-wrap">
        <AppPerk icon="sync">Otomatik Köy Algılama</AppPerk>
        <AppPerk icon="inventory_2">Ambar & Extra Üretim Desteği</AppPerk>
        <AppPerk icon="shield">256-Bit Şifreli Aktarım</AppPerk>
      </XStack>
    </YStack>
    <YStack className="w-full lg:flex-[5] gap-3">
      <T v="label-md">İşletim sisteminizi seçip indirin:</T>
      <DownloadButton icon="desktop_windows" label="Windows için İndir (.exe)" size="48.2 MB" onPress={() => onSelect('TownshipMarket-Setup-v2.4.1.exe')} />
      <DownloadButton icon="laptop_mac" label="macOS için İndir (.dmg)" size="52.6 MB" variant="secondary" onPress={() => onSelect('TownshipMarket-v2.4.1.dmg')} />
    </YStack>
  </Card>
)

const DownloadSection = ({ sectionRef, onSelect }: RefProps & SelectProps) => (
  <Section sectionRef={sectionRef} className="bg-surface-container-low">
    <Heading eyebrow="BİLGİSAYARINIZDA" title="Şimdi bilgisayarınıza geçin" subtitle="Resmi uygulama üzerinden güvenli bağlantı. Tarayıcıdan dosya seçmeden, tek tıkla köyünüzü senkronize edin." />
    <Warning />
    <TownshipDownloadWarning />
    <DownloadCard onSelect={onSelect} />
  </Section>
)

const SecurityRow = ({ icon, color, text }: { icon: string; color: string; text: string }) => (
  <XStack className="items-center gap-3">
    <Icon name={icon} color={color} />
    <T className="flex-1">{text}</T>
  </XStack>
)

const Security = ({ sectionRef }: RefProps) => (
  <Section sectionRef={sectionRef} gap="gap-4" className="bg-surface">
    <Heading title="Güvenli ve anlaşılır bir deneyim" subtitle="Ne yapmanız gerektiğini her adımda açıkça gösteriyoruz." />
    <Card className="bg-surface-container-low w-full max-w-[672px] self-center gap-3">
      {SECURITY.map((item) => <SecurityRow key={item.text} {...item} />)}
    </Card>
  </Section>
)

type FaqItemProps = { question: string; answer: string; open: boolean; last: boolean; onPress: () => void }

const FaqItem = ({ question, answer, open, onPress, last }: FaqItemProps) => (
  <YStack className={last ? '' : 'border-b border-outline-variant'}>
    <Pressable className="flex-row items-center justify-between gap-3 px-5 py-4" onPress={onPress} aria-expanded={open}>
      <T v="title-md" className="flex-1">{question}</T>
      <Icon name={open ? 'remove' : 'add'} color="on-surface-variant" />
    </Pressable>
    {open && <T className="px-5 pb-4 text-on-surface-variant">{answer}</T>}
  </YStack>
)

const Faq = ({ sectionRef }: RefProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  return (
    <Section sectionRef={sectionRef} gap="gap-4" className="bg-surface-container-low">
      <Heading eyebrow="YARDIM" title="Sıkça sorulan sorular" subtitle="Aklınıza takılan soruların cevaplarını burada bulabilirsiniz." />
      <Card className="p-0 w-full max-w-[848px] self-center">
        {FAQS.map(([q, a], i) => (
          <FaqItem key={q} question={q} answer={a} open={openIndex === i} last={i === FAQS.length - 1}
            onPress={() => setOpenIndex(openIndex === i ? null : i)} />
        ))}
      </Card>
    </Section>
  )
}

const FooterColumn = ({ title, links }: { title: string; links: string[] }) => (
  <YStack className="w-full md:flex-1 gap-2">
    <T v="label-md">{title}</T>
    {links.map((link) => (
      <Pressable key={link} className="self-start"><T className="text-on-surface-variant">{link}</T></Pressable>
    ))}
  </YStack>
)

const Payments = () => (
  <YStack className="w-full md:flex-1 gap-2">
    <T v="label-md">GÜVENLİ ÖDEME</T>
    <XStack className="gap-2 flex-wrap">
      {['iyzico', 'Visa / Mastercard', 'Troy'].map((name) => (
        <View key={name} className="rounded-card border border-outline-variant bg-surface-container-low px-3 py-1">
          <T v="label-sm">{name}</T>
        </View>
      ))}
    </XStack>
    <T v="label-sm" className="text-on-surface-variant">256-Bit SSL & 3D Secure ile güvenli ödeme</T>
  </YStack>
)

const Footer = () => (
  <YStack className="w-full bg-surface">
    <YStack className="w-full max-w-[1280px] mx-auto px-page-margin py-gutter-xl gap-6 md:flex-row">
      <YStack className="w-full md:flex-1 gap-2">
        <T v="title-lg">Township Market</T>
        <T className="text-on-surface-variant">Township oyuncuları için uygulama destekli T-Cash, Altın ve oyun içi malzeme platformu.</T>
      </YStack>
      {Object.entries(FOOTER).map(([title, links]) => <FooterColumn key={title} title={title} links={links} />)}
      <Payments />
    </YStack>
    <View className="border-t border-outline-variant py-3 px-6 items-center">
      <T v="label-sm" className="text-on-surface-variant text-center">© 2026 Township Market — Tüm hakları saklıdır.</T>
    </View>
  </YStack>
)

const Toast = ({ file }: { file: string }) => (
  <XStack role="status" className="items-center gap-[10px] rounded-full bg-inverse-surface border border-outline-variant px-5 py-3" style={{ position: 'fixed', right: 24, bottom: 24, zIndex: 50, maxWidth: '90vw' }}>
    <Icon name="downloading" color="secondary-container" />
    <T v="label-md" className="text-inverse-on-surface shrink">{file} indiriliyor...</T>
  </XStack>
)

export const LandingPage = () => {
  const refs: Record<SectionKey, RefObject<any>> = { how: useRef(null), connect: useRef(null), download: useRef(null), security: useRef(null), faq: useRef(null) }
  const goTo = (key: SectionKey) => {
    const top = refs[key].current?.getBoundingClientRect().top
    if (top !== undefined) window.scrollBy({ top: top - 68, behavior: 'smooth' })
  }
  const [file, setFile] = useState<string | null>(null)

  useEffect(() => {
    if (!file) return
    const timer = setTimeout(() => setFile(null), 3000)
    return () => clearTimeout(timer)
  }, [file])

  return (
    <YStack className="w-full bg-surface">
      <Header goTo={goTo} />
      <Hero goTo={goTo} />
      <HowItWorks sectionRef={refs.how} />
      <ConnectGame sectionRef={refs.connect} onDownload={() => goTo('download')} />
      <DownloadSection sectionRef={refs.download} onSelect={setFile} />
      <Security sectionRef={refs.security} />
      <Faq sectionRef={refs.faq} />
      <Footer />
      {file && <Toast file={file} />}
    </YStack>
  )
}