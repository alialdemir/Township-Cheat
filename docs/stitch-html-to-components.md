# Stitch HTML → Proje Bileşen Yapısına Dönüştürme Promptu

`stitch.google.com` üzerinden üretilen tek dosyalık Tailwind HTML çıktısını (ör. `design/code.html`, ekran görüntüsü `design/screen.png`) bu reponun gerçek mimarisine göre **bölünmüş bileşenlere** çevirmek için kullanılacak prompt.

**Kullanım:** Aşağıdaki promptu kopyalayıp sonuna HTML dosyasını ekleyerek gönderin.
`Header` ve `Footer` zaten hazır; prompt onları **kodlamayı yasaklar**, yalnızca isimleriyle kullanır.

> `@docs/stitch-html-to-components.md` içindeki kuralları uygula. Kaynak: `@design/code.html` (görsel referans: `@design/screen.png`). Hedef: `/landing`.

---

## Kopyalanabilir Prompt

```markdown
# Görev
Sana stitch.google.com'dan çıkarılmış, tek dosyalık Tailwind HTML kodu verilecek
(ör. `design/code.html`, referans görsel `design/screen.png`).
Bu HTML'i `clients/` monorepo'sunun gerçek dosya yapısına ve tasarım sistemine göre
**tek bir devasa component yazmadan**, bölümlere ve tekrar eden parçalara ayırarak
TypeScript/React bileşenlerine dönüştür.

Çalışma dizini: `/Users/ali/Documents/GitHub/Township-Cheat`
Mevcut durum: Next.js uygulamasında yalnızca `/landing` rotası vardır
(`clients/apps/next/app/landing/page.tsx`), kök `/` → `/landing` yönlendirmesi
`clients/apps/next/next.config.js` içindedir. Yeni rota açma; istenen sayfayı
`/landing` (veya verilen hedef rotayı) güncelleyerek üret.

## 0. Hazır bileşenler — Header ve Footer (kodlama YASAK)
`Header` ve `Footer` zaten tasarlanıp kodlandı. Stitch HTML'indeki `<header>` ve
`<footer>` bloklarını **yeniden kodlama, dönüştürme, düzenleme veya silme**;
yalnızca aşağıdaki isimlerle import edip olduğu gibi kullan:

| İsim | Dosya | Kullanım | İç yardımcılar (dokunma) |
|---|---|---|---|
| `Landing.Header` | `clients/packages/ui/src/components/landing/header.tsx` | `<Landing.Header goTo={goTo} />` | `Logo`, `NavLink`, `HeaderDownload` |
| `Landing.Footer` | `clients/packages/ui/src/components/landing/footer.tsx` | `<Landing.Footer />` | `FooterColumn`, `Payments` |

`clients/packages/app/features/landing/landing-page.tsx` içinde ikisi de zaten
sıralı: `<Landing.Header goTo={goTo} />` en üstte, `<Landing.Footer />` en altta.
Yeni HTML verildiğinde yalnızca aradaki `<main>` / `<section>` içeriğini üret;
header ve footer için **dosya oluşturma veya değişiklik yapma**, sadece isimlerini koru.

## 1. Kaynağı analiz et
- HTML dosyasını baştan sona incele (base64 görseller nedeniyle ~1 MB olabilir;
  dosyayı olduğu gibi kaynak koda kopyalama, bölüm bölüm oku).
- `<main>`, `<section id="...">` ve HTML yorumlarını bölüm sınırları olarak kabul et;
  `<header>` ve `<footer>` bölümlerini **atla** (bkz. Bölüm 0).
- Tekrar eden kart/satır/etiket kalıplarını (adım kartı, SSS satırı, özellik satırı,
  buton grupları vb.) tespit et ve veri + alt bileşen olarak ayır.
- Metinleri Türkçe ve **birebir aynı** koru; kısaltma/çeviri yapma.

## 2. Hedef dosya yapısı (zorunlu)
Bileşenler `features/` altında **durmaz**; tamamı `clients/packages/ui/src/components/`
altında ortak / feature bazlı ayrılır. 670 satırlık tek dosya **yasak**:

clients/packages/ui/src/components/
  core/                       # temel primitive'ler (bkz. Bölüm 3)
  common/                     # ortak bileşenler → @my/ui `Common`
    toast.tsx                 # <Common.Toast file={...} />
    index.ts
  landing/                    # yalnızca /landing'e ait → @my/ui `Landing`
    header.tsx                # HAZIR — dokunma (Landing.Header)
    hero.tsx
    how-it-works.tsx
    connect-game.tsx
    download.tsx
    security.tsx
    faq.tsx
    footer.tsx                # HAZIR — dokunma (Landing.Footer)
    content.ts                # NAV, STEPS, SECURITY, FAQS, FOOTER
    types.ts                  # SectionKey, RefProps, GoToProps, SelectProps
    index.ts
clients/packages/app/features/<feature>/
  <feature>-page.tsx          # yalnızca kompozisyon, ~40-60 satır; @my/ui'den import eder
  use-<feature>-sections.ts   # ref'ler ve goTo kaydırma mantığı (gerekliyse)
clients/apps/next/app/<route>/page.tsx  # feature kökünü import eden ince Next sayfası

Kurallar:
- `clients/packages/app/features/**` altında **yeni `components/` klasörü açma**.
- Bağımlılık yönü `app → ui` zorunlu; `packages/ui` asla `packages/app`'ten import
  etmez. Bu yüzden bölüm metinleri (`content.ts`) ve tipler (`types.ts`) ilgili
  `components/<feature>/` klasöründe yaşar; state/ref hook'ları feature'da kalır.
- Sınıflandırma: **2+ feature'da ortak** kullanılacaksa `components/common/`
  (`Common.*`), **tek feature'a özel** ise `components/<feature>/` (`<Feature>.*`)
  altına koy. Her alt klasörde `index.ts` barrel bulunur.
- Dosya adları kebab-case, dışa aktarılan bileşen adları PascalCase.
- Bileşenler barrel üzerinden named export; `default export` yalnızca Next
  `page.tsx` içinde.
- Bir bölüm dosyası ~150 satırı geçiyorsa tekrar eden alt parçaları ayrı dosyaya
  veya aynı dosyada küçük yerel bileşenlere böl.
- Etkileşimli dosyaların ilk satırı `'use client'`.
- Yalnızca ilgili feature ve `packages/ui/src/components/<feature>` dizinini değiştir;
  başka sayfa/feature ekleme, silme veya yeniden adlandırma yapma.

## 3. UI katmanı — `@my/ui` → `Core` / `Common` / `Landing`
`clients/packages/ui/src/index.tsx` şunları dışa aktarır:
- `export * from 'tamagui'` (isim çakışması olmaması için yeni bileşenler
  **asla** kök export'a `Button`, `Text`, `XStack`, `Header` gibi adlarla eklenmez)
- `export * as Core from './components/core'` — temel primitive'ler
- `export * as Common from './components/common'` — ortak bileşenler (`Common.Toast`)
- `export * as Landing from './components/landing'` — landing bölümleri (`Landing.Header`, …)
- Tipler: `Core` tipleri + `GoToProps`, `RefProps`, `SectionKey`, `SelectProps`

`Core` içindeki hazır primitive'ler (önce bunları kullan):
- Layout: `Core.View`, `Core.XStack`, `Core.YStack`, `Core.Pressable`
- Tipografi: `Core.T` (`v` varyantı + `tone` rengi), `Core.B`, `Core.TYPE`, `Core.TONE_CLASS`
- İkon: `Core.Icon` (`name`, `size`, `color`), `Core.IconColor`
- Buton: `Core.Button` (`variant`, `size`, `icon`, `selected`, `onPress`), `Core.BUTTON_VARIANTS`
- Yüzey: `Core.Card`, `Core.Section`, `Core.Heading`, `Core.NumberBadge`
- Tipler: `BoxProps`, `ButtonProps`, `ButtonSize`, `ButtonVariant`, `IconColor`,
  `IconProps`, `Tone`, `TypographyVariant`

Kurallar:
- HTML'deki `<div>`, `<span>`, `<p>`, `<h1..h6>`, `<button>`, `<a>` etiketlerini
  **ham HTML olarak bırakma**; `Core.*` ve `@my/ui`'den `Image` ile karşıla.
- Yeni bir **temel primitive** yalnızca en az 2 farklı feature'da tekrar
  kullanılacaksa `components/core/` altına ekle.
- Yeni bir **bölüm/bileşen**: ortaksa `components/common/`, tek feature'a özel ise
  `components/<feature>/` altına ekle ve ilgili `index.ts` barrel'ından dışa aktar.
- `Core` bileşenlerine `style` prop'u verirken varsayılan stilleri ezme:
  `Core.Pressable` için `cursor: 'pointer'` korunmalı, gerekirse açıkça yazılmalı.

## 4. Stitch → proje eşlemesi
| Stitch HTML | Projedeki karşılığı |
|---|---|
| Tailwind CDN `<script>`, `tailwind.config`, `<style>` bloğu | Sil; HTML içine yeni Tailwind config veya `@theme` **ekleme**. Tokenlar `@my/config` içinde: renkler `packages/config/src/themes.ts`, boşluk/yarıçap `packages/config/src/tamagui.config.ts`, tipografi `packages/config/src/fonts.ts`. Sınıf adları `@tamagui/tailwind` + `@my/config` ile çözülür; CSS `apps/next/app/globals.css` üzerinden gelir. Eksik token varsa ilgili `packages/config/src` dosyasına ekle |
| `bg-light-primary`, `text-light-on-primary`, `border-light-outline-variant`, `bg-light-surface-container-low` … | `light-` / `dark-` önekini **kaldır**: `bg-primary`, `tone="on-primary"`, `border-outline-variant`, `bg-surface-container-low`. Aydınlık/karanlık tema geçişi Tamagui tarafından yönetilir |
| Font + boyut kombinasyonları (`font-heading text-4xl font-bold tracking-tight` …) | `Core.T v="display-lg" \| "headline-lg" \| "headline-md" \| "title-lg" \| "title-md" \| "body-lg" \| "body-md" \| "label-lg" \| "label-md" \| "label-sm" \| "mono"` |
| Metin rengi sınıfı (`text-light-on-surface-variant` vb.) | `Core.T tone="on-surface-variant"` (bkz. `TONE_CLASS`). Renk + tipografi sınıflarını elle birleştirme; `text-on-surface` ile `text-on-primary` çakışır. `TONE_CLASS` dışında bir ton gerekiyorsa `typography.tsx` içindeki tabloya **statik** olarak ekle |
| Dinamik renk (`text-${color}` / `bg-${variant}`) | **Yasak.** `TONE_CLASS`, `BUTTON_VARIANTS` gibi statik eşleme tabloları kullan; `@source` taraması ve `@tamagui/tailwind` yalnızca literal sınıfları görür |
| `<span class="material-symbols-outlined">download</span>` | `<Core.Icon name="download" size={20} color="primary" />` (ikon adı ve statik `IconColor`) |
| `style={{ color: '$onSurfaceVariant' }}` gibi `$` prefiksli inline token | **Yasak** (Tamagui v3'te geçersiz, tarayıcı yok sayar ve konsol uyarısı üretir). `tone` veya Tailwind sınıfı kullan |
| `data-stitch-vh`, `data-*` yardımcı attribute'ları | Sil |
| `min-h-[1024px]` | `min-h-screen` veya uygun yükseklik |
| `max-w-7xl mx-auto py-gutter-xl px-page-margin` | `Core.Section` (dış `w-full border-b border-outline-variant px-page-margin py-gutter-xl`, iç `w-full max-w-[1232px] mx-auto`) veya aynı sınıflar |
| `data:image/png;base64,...` / inline `<img>` | Base64 verisini `clients/apps/next/public/icons/<ad>.<uzantı>` olarak çıkar, TSX içinde `<Image src="/icons/<ad>.<uzantı>" ... />` kullan. Aynı görsel `public/icons/` içinde varsa yeniden kullan. TSX içine base64 **yazma** |
| `<a href="#bolum">`, `<button>` | `Core.Pressable` / `Core.Button` + `onPress={() => goTo('bolum')}`. `Core.Button` sadece `variant="primary" \| "secondary" \| "outline"` ve `size="sm" \| "lg" \| "block"` kabul eder. `role="button"` + `tabIndex={0}` varsa Enter/Space için `onKeyDown` ekle; dış linklerde `Linking.openURL(...)` |
| Accordion / seçilebilir kart `<button>`'ları (SSS, paket seçimi vb.) | Yerel `useState` + `Core.Pressable`/`Core.Card`, `aria-expanded` / `aria-pressed`, `selected` durumu |

## 5. Kod standardı (`clients/biome.json`)
- 2 boşluk girinti, `lineWidth: 100`, tek tırnak, JSX'te çift tırnak, noktalı virgül yok,
  `trailingCommas: es5`, `attributePosition: multiline`.
- Tipleri `import type` ile içe aktar (`useImportType: "error"`).
- `console.log` yasak (`noConsoleLog: "error"`).
- `role="heading"` / `role="status"` gibi Tamagui `Text`/`View` üzerindeki semantik
  roller için Biome uyarısı alınırsa **gerekçeli** `biome-ignore` yorumu ekle.
- Mevcut `landing` bileşenlerindeki stil ve isimlendirme düzenini örnek al
  (`clients/packages/ui/src/components/landing/` ve
  `clients/packages/app/features/landing/landing-page.tsx`).

## 6. Doğrulama (bitirmeden önce çalıştır)
```bash
cd /Users/ali/Documents/GitHub/Township-Cheat/clients
yarn biome check packages/app/features/<feature> packages/ui/src/components
yarn tsc --noEmit -p apps/next/tsconfig.json 2>&1 | grep -E '<feature>|ui/src/components' || echo "NO ERRORS IN NEW FILES"
yarn build
cd apps/next && yarn next build
```
- Repoda başka dosyalarda **önceden var olan** TS hataları olabilir; yalnızca
  dokunduğun dosyalardaki hataları düzelt, ilgisiz dosyalara dokunma
  (`next.config.js` içinde `typescript.ignoreBuildErrors: true`).
- `yarn next build` çıktısında `/landing` statik üretilmeli, yeni beklenmeyen rota çıkmamalı.
- Yeni eklenen renk/tipografi sınıflarının CSS'e girdiğini doğrula:
  `apps/next/app/globals.css` içindeki `@source` satırları `packages/ui/src` ve
  `packages/app` dizinlerini tarar; bu yüzden tüm sınıflar literal olmalı.
- Mümkünse `http://localhost:3000/landing` üzerinde görsel kontrol yap; butonların
  rengi/imleci, ikonlar, görseller ve bölüm kaydırması çalışmalı.

## 7. Teslim raporu
Bitişte şunları özetle:
- Oluşturulan / güncellenen dosyaların listesi ve her birinin satır sayısı
- HTML bölümlerinin → bileşen dosyalarına eşleme tablosu
- `public/icons/` altına çıkarılan varlıklar
- Token / sınıf dönüşümlerinde yapılan önemli kararlar
- Biome, TS, build ve (yapıldıysa) tarayıcı doğrulama sonuçları
```

---

## Hızlı Referans: Mevcut Bölüm Yapısı (`/landing`)

Tüm `<feature>` bileşenleri `clients/packages/ui/src/components/landing/` altındadır
ve `@my/ui` üzerinden `Landing.*` / `Common.*` olarak kullanılır.

| HTML bölümü | Bileşen dosyası / `@my/ui` export'u | Veri / yardımcı |
|---|---|---|
| `<header>` | `landing/header.tsx` → `Landing.Header` (**HAZIR, kodlama/dokunma**) | `landing/content.ts` → `NAV` |
| Hero `<section>` | `landing/hero.tsx` → `Landing.Hero` (`Feature`, `HeroVisual`, `Hero`) | `use-landing-sections.ts` → `goTo` |
| `#nasil-calisir` | `landing/how-it-works.tsx` → `Landing.HowItWorks` (`StepCard`) | `landing/content.ts` → `STEPS` |
| `#kolay-baglanti` | `landing/connect-game.tsx` → `Landing.ConnectGame` (`ConnectQuestion`, `GameShot`, `PhoneStep`) | — |
| `#masaustu-indir` | `landing/download.tsx` → `Landing.DownloadSection` (`Warning`, `TownshipDownloadWarning`, `AppPerk`, `DownloadButton`, `DownloadCard`) | `common/toast.tsx` → `Common.Toast` |
| `#guvenlik` | `landing/security.tsx` → `Landing.Security` (`SecurityRow`) | `landing/content.ts` → `SECURITY` |
| `#sss` | `landing/faq.tsx` → `Landing.Faq` (`FaqItem`) | `landing/content.ts` → `FAQS` |
| `<footer>` | `landing/footer.tsx` → `Landing.Footer` (**HAZIR, kodlama/dokunma**) | `landing/content.ts` → `FOOTER` |
| Kompozisyon | `features/landing/landing-page.tsx` (~40 satır) | `landing/types.ts`, `use-landing-sections.ts` |

## İlgili Dosyalar
- `design/code.html` — Stitch Tailwind HTML örneği
- `design/screen.png` — görsel referans
- `design/township_pazar_tasar_m_sistemi.md` — renk/token tasarım sistemi
- `clients/packages/ui/src/components/core/` — `Core` primitive'leri
- `clients/packages/ui/src/components/common/` — `Common` ortak bileşenleri
- `clients/packages/ui/src/components/landing/` — `Landing` bölüm bileşenleri, `content.ts`, `types.ts`
- `clients/packages/ui/src/index.tsx` — namespace export'ları
- `clients/packages/config/src/themes.ts` — tema token'ları
- `clients/packages/config/src/fonts.ts` — tipografi ölçeği
- `clients/apps/next/app/globals.css` — Tailwind v4 `@source` tarama ayarları
- `clients/biome.json` — lint/format kuralları

---

## İstemci Altyapı Klasör Yapısı (`clients/`)

LangueEdu `clients` yapısından uyarlanan yeniden kullanılabilir altyapı (domain-specific servis/model kopyalanmadı).

```text
clients/
  apps/
    expo/
      app/_layout.tsx                 # Provider + providerContainer bağlar
      utils/
        provider-container.ts         # Expo storeProvider kabı
        store-service.ts              # expo-secure-store tabanlı StoreProvider
    next/
      app/layout.tsx                  # RuntimeEnvScript + NextTamaguiProvider
      utils/
        provider-container.ts         # Web storeProvider kabı
        runtime-env.tsx               # window.__ENV__ runtime config bridge
        store-service.ts              # localStorage tabanlı StoreProvider
  packages/
    app/
      provider/
        NextTamaguiProvider.tsx       # Next theme + Tamagui + Provider sarmalayıcı
        index.tsx                     # Tamagui + i18n + LeCommonProviders
    common/
      package.json                    # @my/common
      tsconfig.json
      src/
        index.tsx
        providers/
          common.tsx                  # LeCommonProviders (Query + Context + Toast)
          index.tsx
          language.ts                 # ILanguageProvider (store-backed)
          token.ts                    # ITokenProvider (store-backed)
        utils/
          http-adapter.ts             # Axios HttpClient + token refresh/interceptors
          index.ts
          service-container.ts        # DI container (httpClient/serviceBase)
    core/
      package.json                    # @my/core
      tsconfig.json
      src/
        index.tsx
        constants/
          config-global.ts            # BASE_URL/API, CLIENT_ID, SESSION_KEY, UI_LANGUAGE_KEY
          index.ts
        contexts/
          index.ts
          provider-context.ts         # LeProviderContext (platform Provider)
          service-context.ts          # LeServiceContext (DI container)
        hooks/
          index.ts
          use-is-mobile.ts            # Tamagui media + Platform tabanlı
          use-toast-bridge.ts         # toastEmitter -> UI toast köprüsü
          use-toast.ts                # useToastController sarmalayıcı (success/error/warn/info)
        services/
          index.ts
          service-base.ts             # HttpClientProvider + 401 refresh/retry
        type/
          index.tsx
          common/
            index.ts
            result.ts                 # Result / ResultOf
          providers/
            container-service.ts      # IContainerService
            http.ts                   # HttpClientProvider
            index.ts
            language.ts               # ILanguageProvider
            provider.ts               # Provider (storeProvider)
            store.ts                  # StoreProvider
            token.ts                  # ITokenProvider
          user/
            token.ts                  # TokenModel
        utils/
          auth-events.ts              # session-expired event
          compose-providers.tsx       # provider composition helper
          error-message.ts            # API error message normalizer
          index.ts
          navigation.ts               # navigation helpers
          toastEmitter.ts             # imperative toast event bus
    query/
      package.json                    # @my/query
      tsconfig.json
      src/
        index.tsx
        common/
          client.tsx                  # getQueryClient + QueryProviders
          index.ts
    ui/
      src/
        i18n/
          core.ts                     # initI18n/setUILanguage/useUILanguage
          index.tsx
          locale.native.ts            # expo-localization device locale
          locale.ts                   # web navigator locale
          locales/
            en.ts
            index.ts                  # lazy locale loading
            tr.ts
```

### Bağlantı Akışı

- `apps/*/utils/store-service.ts` + `provider-container.ts` platforma özel `StoreProvider` üretir.
- `app/provider/index.tsx` Tamagui + I18next + `LeCommonProviders` kurar.
- `LeCommonProviders` (`packages/common`) `TokenProvider`, `LanguageProvider`, `HttpClient`, `ServiceContainer` oluşturur; `QueryProviders` ve core context’leri compose eder.
- `ServiceBase`/`HttpClient` token ekleme, refresh ve 401 retry davranışını merkezileştirir.
- `@my/ui` i18n’i export eder; `useToastBridge` imperative `toastEmitter` olaylarını UI toast’una bağlar.
