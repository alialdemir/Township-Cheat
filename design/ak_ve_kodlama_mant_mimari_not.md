# Township Market — Tamagui Turborepo Mimarisi, Akış ve Sayfa Bazlı Çalışma Mantığı

Bu doküman; **Next.js (Web)**, **Expo (Mobil)** ve **Electron.js (Masaüstü)** istemcilerini tek bir **Turborepo** monorepo çatısı altında **Tamagui** (`@tamagui/tailwind` uyumlu) ve **Component-Based Development (Bileşen Tabanlı Geliştirme)** yaklaşımıyla nasıl geliştireceğimizi, tüm sayfaların çalışma mantığını, İngilizce API endpoint'lerini ve **i18n** yapısını tanımlar.

> **Kodlama Öncesi Zorunlu Kurallar (Lokal AI İçin):**
> 1. **Önce Klasör Yapısını İncele:** Kodlamaya başlamadan önce mutlaka mevcut projenin klasör yapısını (`apps/*`, `packages/*`, mevcut config ve dosyalar) baştan sona gözden geçir ve yeni kodları var olan yapıya uyumlu şekilde yerleştir.
> 2. **Zorunlu Doküman Okuma:** **`DESIGN.md`** (Tasarım Sistemi, renk rolleri, tipografi, spacing) ve **`docs/CONFIG_CORE_I18N_TASLAGI.md`** (`packages/config` & `packages/core` — i18n + Tipler + Endpoint'ler) dokümanlarını baştan sona okuyup referans al.
> 3. **İlk İş: Font &amp; Tasarım Sistemi Ayarları:** Ekranları kodlamadan önce **ilk sırada** `DESIGN.md` tasarım sistemini (`packages/config` — `themes.ts`, `fonts.ts`, `tamagui.config.ts`) kur ve `DM Sans` + `JetBrains Mono` font dosyalarını indirip **`/clients/apps/next/public/fonts/`** altına koy; bu fontların Tamagui üzerinden **hem Web (`apps/next`) hem de Mobil (`apps/expo`)** tarafında yüklenmesini sağla (detaylar için **Bölüm 5**).
> 4. **Önce Frontend (Backend Henüz Yazılmasın):** İlk aşamada **kesinlikle backend / veritabanı yazma**. Yalnızca **frontend** arayüzlerini, ortak bileşenleri, state yönetimini ve `packages/core/src/services` + `packages/query` üzerinden backend'e istek atacak API çağrı katmanını (endpoint URL'leri, request/response tipleri ve mock/placeholder veri akışıyla) tamamla; gerçek backend uçları sonraki aşamada bağlanacaktır.

---

## 1. Genel Mimari İlkeler

- **Monorepo &amp; Paylaşılan Kod**: İş mantığı, state yönetimi, API istemcisi ve ekran bileşenleri `packages/*` altında geliştirilir; `apps/next`, `apps/expo` ve `apps/electron` yalnızca platforma özel router, native köprü ve kabuk (shell) görevini üstlenir.
- **Tamagui + `@tamagui/tailwind` &amp; `DESIGN.md` Tema Uyumu**:
  - Tüm tasarım token'ları (**renk rolleri, tipografi, spacing, radius**) doğrudan **`DESIGN.md` ve kök `tailwind.config.js`** referans alınarak hazırlanır; hiçbir geliştirici rastgele hex renk veya piksel değeri yazmaz.
  - **`packages/config/src/themes.ts`**: `DESIGN.md` içindeki tüm `light-*` ve `dark-*` semantik renk rolleri (`surface`, `surfaceContainerLow`, `surfaceContainer`, `onSurface`, `onSurfaceVariant`, `outlineVariant`, `primary`, `secondary`, `tertiary`, `success`, `warning`, `info`) birebir Tamagui tema objesine aktarılır.
  - **`packages/config/src/fonts.ts` &amp; `tamagui.config.ts`**: `DM Sans` (display, headline, title, body, label) ve `JetBrains Mono` (`tabular-nums` sayısal alanlar) font ölçekleri ile `gutter-xs`–`gutter-xl`, `page-margin`, `radius` token'ları `DESIGN.md` ile birebir tanımlanır.
  - **`tailwind.config.js` &amp; `@tamagui/tailwind`**: `apps/next`, `apps/expo` ve `apps/electron` aynı `packages/config` token'larını ve `@tamagui/tailwind` eşlemesini kullanarak Tailwind sınıflarıyla (`bg-light-primary`, `text-light-on-surface`, `p-gutter-md` vb.) Tamagui bileşenlerini birebir uyumlu çalıştırır.
- **Component-Based Development (Bileşen Tabanlı Geliştirme) &amp; Ortak UI Kuralı**:
  - **Tek Merkezli Ortak Bileşenler (`packages/ui/src/components/`)**: `Button`, `Card`, `Badge`, `Tabs`, `InputField`, `CompactHeader`, `VillagePopover`, `CartBadge`, `LoginModal` gibi tüm ortak UI bileşenleri yalnızca **`packages/ui/src/components/`** klasörü altında bir kez yazılır. Hiçbir sayfa veya platform (`apps/next`, `apps/expo`, `apps/electron`) aynı bileşeni kendi içinde kopyalayarak yeniden yazmaz.
  - **Değişen Yerlerin Props ile Yönetilmesi**: Sayfalar, durumlar (misafir/giriş yapmış) veya varyantlar arasında değişen tüm başlık, etiket, ikon, renk varyantı, rozet, liste verisi ve aksiyonlar **props** üzerinden dışarıdan geçirilir:
    - Örn. `<CompactHeader isAuthenticated={...} activeRoute={...} cartCount={...} onOpenLogin={...} />`
    - Örn. `<Button variant="primary | secondary" icon={...} label={t(...)} loading={...} onPress={...} />`
    - Örn. `<ProductCard title={...} price={...} badge={...} onAddToCart={...} />`
  - **Özellik / Sayfa Katmanı (`packages/app/features/<feature>/`)**: `packages/ui/src/components/` altındaki ortak bileşenleri uygun props'larla birleştirip `packages/query` hook'ları ve `packages/core` servisleriyle bağlar.
- **Çoklu Dil (i18n — İlk Aşamada Yalnızca `tr`)**: Tüm ekranlarda, butonlarda, hata mesajlarında ve yasal metinlerde sabit metin (hardcoded string) kullanılmaz. `packages/core/src/i18n/` altında **yalnızca Türkçe (`tr.json`)** sözlük oluşturulur (`useTranslation()` hook'u ile Next.js, Expo ve Electron'da ortak çalışır); diğer diller sonradan eklenecektir.
- **İkon Stratejisi (Tamagui Icon Packs &amp; Özel SVG'ler)**: Standart UI ikonları için öncelikle **Tamagui Icon Packs** (`@tamagui/lucide-icons`) kullanılır; orada bulunamayan özel ikonlar için kendi SVG dosyası oluşturulup **`/clients/apps/next/public/icons/`** klasörüne eklenir. Township'e özel tüm oyun ikonları da bu klasörde tutulur.
- **İngilizce Endpoint Standardı**: Tüm backend ve BFF API uç noktaları (`/api/v1/...`) İngilizce isimlendirilir.

---

## 2. Önerilen Proje Klasör Yapısı (Turborepo)

```text
.
├── .DS_Store
├── .gitignore
├── .yarnrc
├── README.md
├── apps
│   ├── electron                      # Masaüstü Uygulaması (Windows .exe / macOS .dmg)
│   │   ├── src
│   │   │   ├── main.ts               # Process Guard, dosya sistemi erişimi, auto-updater
│   │   │   ├── preload.ts            # Güvenli IPC köprüsü (contextBridge)
│   │   │   └── sync-engine.ts        # Yerel köy verisi okuma, yedekleme (snapshot) ve atomik yazma
│   │   ├── electron-builder.yml
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── expo                          # Mobil Uygulama (iOS / Android)
│   │   ├── .env.example
│   │   ├── app
│   │   │   ├── [...slug].tsx         # Dinamik rota & i18n yönlendirme
│   │   │   ├── _layout.tsx           # Root Provider + Tamagui + Query + i18n
│   │   │   └── index.tsx             # Giriş ekranı
│   │   ├── app.json
│   │   ├── metro.config.js
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── next                          # Web & Mobil Web Mağaza (SSR / App Router)
│       ├── AGENTS.md
│       ├── app
│       │   ├── [...slug]
│       │   ├── api                   # BFF / Route Handlers (/api/v1/*)
│       │   ├── globals.css
│       │   ├── layout.tsx
│       │   ├── page.tsx
│       │   └── providers.tsx
│       ├── mocks
│       │   └── landing.ts
│       ├── next-env.d.ts
│       ├── next.config.js
│       ├── package.json
│       ├── public
│       │   ├── fonts                 # İndirilen DM Sans & JetBrains Mono font dosyaları
│       │   ├── icons                 # Tamagui'de olmayan özel SVG'ler & tüm Township oyun ikonları
│       │   └── images
│       └── tsconfig.json
├── package.json
├── packages
│   ├── app                           # Tüm sayfa/özellik ekranları (Platformdan bağımsız)
│   │   ├── features
│   │   │   ├── landing               # Tanıtım & Desktop App İndir
│   │   │   ├── store-home            # Ana Sayfa (Vitrin & Kategoriler )
│   │   │   ├── currency-packs        # Yeşil Para (T-Cash) & Altın Paketleri
│   │   │   ├── item-market           # İtem Pazarı (Filtreli İlanlar)
│   │   │   ├── cart                  # Sepet
│   │   │   ├── checkout              # Ödeme (Kart / iyzico)
│   │   │   ├── sync-success          # Ödeme Başarılı & Köy Senkronizasyonu
│   │   │   ├── automation-depot      # Otomasyon & Ambar (Genel Bakış, Fabrikalar, Tarım, Taşıtlar)
│   │   │   ├── refer-earn            # Arkadaşını Davet Et — Bonus Kazan
│   │   │   ├── social-coop           # Sosyal Akış & Kooperatif Yardım
│   │   │   ├── legal                 # Yasal Metinler & Çerez Ayarları
│   │   │   ├── desktop-shell         # Electron masaüstü uygulama içi ekranlar
│   │   │   └── coming-soon
│   │   ├── index.ts
│   │   ├── package.json
│   │   ├── provider
│   │   │   └── index.tsx             # Tamagui, TanStack Query, Auth, i18n, Cart Context
│   │   └── tsconfig.json
│   ├── common                        # Ortak yardımcı provider ve yardımcılar
│   │   ├── package.json
│   │   ├── src
│   │   │   ├── index.ts
│   │   │   └── providers             # Toast, Modal, CookieConsentProvider
│   │   └── tsconfig.json
│   ├── config                        # Tasarım Sistemi (Tamagui + @tamagui/tailwind)
│   │   ├── package.json
│   │   ├── src
│   │   │   ├── fonts.ts              # DM Sans + JetBrains Mono (tabular-nums)
│   │   │   ├── index.ts
│   │   │   ├── tamagui.config.ts     # Breakpoint, spacing, radius, tokens
│   │   │   └── themes.ts             # Light tema renk rolleri (#006A38, #904D00, #BA0035)
│   │   └── tsconfig.json
│   ├── core                          # İş mantığı, tipler, API client, i18n
│   │   ├── package.json
│   │   ├── src
│   │   │   ├── constants
│   │   │   ├── i18n                  # tr.json (diğer diller sonradan eklenecek), useTranslation()
│   │   │   ├── index.ts
│   │   │   ├── services              # HTTP client, auth, payment, electron-ipc
│   │   │   └── type                  # Village, Product, Order, DepotLedger, SyncStatus
│   │   └── tsconfig.json
│   ├── query                         # TanStack Query hook'ları & cache anahtarları
│   │   ├── package.json
│   │   ├── src
│   │   │   ├── index.ts
│   │   │   ├── landing.ts
│   │   │   ├── catalog.ts
│   │   │   ├── cart.ts
│   │   │   ├── checkout.ts
│   │   │   ├── depot.ts
│   │   │   ├── referrals.ts
│   │   │   └── social.ts
│   │   └── tsconfig.json
│   └── ui                            # Yeniden kullanılabilir atomik UI bileşenleri
│       ├── package.json
│       ├── src
│       │   ├── components            # Button, Card, Badge, Tabs, Input, CompactHeader
│       │   ├── hooks                 # useDebounce, useResponsiveShell
│       │   ├── index.ts
│       │   ├── landing               # Hero, StepCards, FaqAccordion, DownloadCard
│       │   └── layouts               # AppShellLayout (Kompakt 2 satırlı header + footer)
│       └── tsconfig.json
├── project-tree.txt
├── tsconfig.base.json
├── tsconfig.json
├── turbo.json
└── yarn.lock
```

---

## 3. Uçtan Uca Sistem Akışı (Nasıl Çalışır?)

### 3.1. Açılış Yönlendirmesi, Misafir Gezinme ve Login Butonu / Akışı

- **Açılış Rotası (Auth Gate)**:
  - Kullanıcı **login olmuşsa** (geçerli oturum/token varsa) uygulama açılışında doğrudan **Home Page** (`store-home` / `AnaSayfa`) açılır.
  - Kullanıcı **hiç login olmamışsa** (oturum yoksa) açılışta **Tanıtıcı Landing** (`landing` / `TanitimLanding`) sayfası gelir.
- **Misafir Olarak Mağaza Gezinme**:
  - Mağazadaki tüm sayfalar (`AnaSayfa`, `YesilParaAltin`, `ItemPazari`, `OtomasyonDepo`, `DavetKazan`, `SosyalKooperatif`, `Sepet`, `YasalPolitikalar`) **login olmadan da serbestçe gezilebilir**.
  - Misafir kullanıcılar ürün inceleyebilir, filtreleme/arama yapabilir ve **sepete ürün ekleyebilir** (misafir sepeti `localStorage` / `AsyncStorage` üzerinde tutulur).

#### Login Butonunun Çıkması Gereken Kısımlar

1. **Ortak Kompakt Header (Tüm Mağaza Sayfaları — Web &amp; Mobil)**:
   - Kullanıcı giriş yapmamışken (`isAuthenticated === false`), sağ üstteki **Köy Bakiye / Köy Bilgisi hapı** (`#village-popover-btn` / `#btn-mobile-village`) yerine **"Giriş Yap"** butonu görünür.
   - Giriş yapıldığında bu buton otomatik olarak köy bakiyesine (`1.240 T-Cash`) ve `VillagePopover` menüsüne dönüşür.
2. **Tanıtıcı Landing (`TanitimLanding` / `TanitimLandingMobil`)**:
   - Üst navigasyon barında **"Mağazaya Git"** yanında veya sağ üstte **"Giriş Yap"** butonu yer alır.
3. **Sayfa İçi Korumalı Alanlar (Guest State CTA'ları)**:
   - **Otomasyon &amp; Ambar (`OtomasyonDepo`)**: Misafir modunda ambar özetinin veya aksiyon butonlarının yanında **"Köyünü Bağlamak için Giriş Yap"** butonu gösterilir; **"Ambardakileri Oyuna Ekle"** / **"Ambarı Yenile"** / otomasyon anahtarları login popup'ı tetikler.
   - **Arkadaşını Davet Et (`DavetKazan`)**: Kişisel davet kodu kartında kod yerine **"Davet Kodunu Görmek için Giriş Yap"** butonu çıkar; kod kullanma formu da giriş ister.
   - **Sosyal &amp; Kooperatif (`SosyalKooperatif`)**: Akış ve yardım talepleri okunabilir; ancak gönderi oluşturma (`PostComposer`) alanında **"Paylaşım Yapmak için Giriş Yap"** butonu görünür.
   - **Sepet (`Sepet`)**: Misafir kullanıcı ürünleri sepete ekleyip tutarı görebilir; **"Ödemeye Geç"** butonuna bastığında ödeme öncesi köy doğrulaması için Login Popup açılır.

#### Login Tetikleme ve Oturum Açma Akışı (`useAuthGate`)

1. **Tetikleme**: Kullanıcı Header'daki **"Giriş Yap"** butonuna veya korumalı bir aksiyona (*Ödemeye Geç*, *Ambardakileri Oyuna Ekle*, *Ambarı Yenile*, *Davet Kodu Kullan*, *Gönderi Paylaş / Yardım Et*) tıklar.
2. **Aksiyonu Bekletme**: `useAuthGate()` hook'u `isAuthenticated` değerini kontrol eder; oturum yoksa hedef aksiyonu (`pendingAction`) hafızaya alır ve **Login Popup**'ı (`LoginModal` — `XmlLoginPopup` / `XmlLoginPopupMobil`) açar.
3. **Giriş Seçenekleri**:
   - **Kullanıcı Adı &amp; Şifre ile Giriş Yap** (`POST /api/v1/auth/login`): Kullanıcı adı/Köy ID ve şifre ile oturum açar.
   - **Desktop App ile Giriş Yap** (`POST /api/v1/desktop/pair`): Masaüstü Electron uygulamasıyla tek tıkla köy oturumunu eşleştirir.
4. **Devam Etme &amp; Senkronizasyon**:
   - Giriş başarılı olduğunda `AuthContext` güncellenir, Header'daki **"Giriş Yap"** butonu köy bakiyesiyle değişir.
   - Misafir sepeti varsa sunucu sepetiyle birleştirilir (`POST /api/v1/cart/merge`).
   - Popup kapanır ve bekleyen `pendingAction` otomatik olarak kaldığı yerden devam eder (ör. doğrudan `/checkout` ekranına geçilir veya ambar aktarımı başlatılır).

### 3.2. Adım Adım Teslimat ve Senkronizasyon Akışı

1. **Hazırlık &amp; Hesap Bağlama**: Oyuncu telefonundaki Township oyununda **Ayarlar → Save Progress** üzerinden köyünü Facebook veya Apple'a bağlar ve oyunu tüm cihazlarda kapatır.
2. **Desktop App Kurulumu (`apps/electron`)**: Tarayıcıdan manuel dosya yükleme yoktur. Kullanıcı `TanitimLanding` üzerinden `.exe` veya `.dmg` indirir.
3. **Köy Algılama &amp; Eşleştirme**: Electron uygulaması yerel oyun dizinini okur, `User ID` (`#TS-849201`), köy adı, seviye ve bakiyeyi sunucuya bağlar (veya kullanıcı mağaza içinden kullanıcı adı/şifre ile giriş yapar).
4. **Mağaza &amp; Ödeme (`apps/next` &amp; `apps/expo`)**: Kullanıcı paket/item seçip sepeti onaylar. Ödeme tamamlandığında sipariş sunucuda `in_depot` durumuna geçer.
5. **Ambar &amp; Köy Senkronizasyonu**: Satın alınan ürünler ve otomasyon çıktıları **Pazar Ambarı**'na yazılır. Kullanıcı **"Ambardakileri Oyuna Ekle"** dediğinde Electron `Process Guard` oyunun kapalı olduğunu doğrular, snapshot yedeği alır ve 256-bit şifreli aktarım ile köy verisini günceller.

---

## 4. Sayfa Bazlı Çalışma Mantığı, Bileşenler ve Endpoint'ler

### 4.0. İlk Adım: Yakında — Hazırlanıyor (`packages/app/features/coming-soon`) &amp; Zorunlu Route İskeleti

> **Zorunlu Başlangıç Kuralı (Next.js + Expo):** Bir sayfanın tasarımı veya içeriği henüz kodlanmaya başlanmasa bile, **hem `apps/next` (App Router `page.tsx`) hem de `apps/expo` (Expo Router ekran dosyaları) içinde tüm URL/sayfa rotaları en baştan oluşturulmalıdır**. Navigasyon, kart veya footer linkleri asla `#` veya ölü link bırakılmaz; henüz kodlanmamış tüm sayfalar ortak **`ComingSoonScreen`** bileşenini (`YakindaHazirlaniyor`) render eder. İlgili ekran sırası geldiğinde bu rota gerçek özellik bileşeniyle değiştirilir.

- **Referans Ekran**: `YakindaHazirlaniyor` (`packages/app/features/coming-soon`)
- **Çalışma Mantığı**:
  - `AppShellLayout` (Header + Footer) içinde ortalanmış tek kart olarak çalışır; kullanıcının tıkladığı URL'nin Web (`Next.js`) ve Mobil (`Expo`) tarafında tanımlı olduğunu gösterir ve **"Ana Sayfaya Dön"** / **"Otomasyon &amp; Ambar"** hızlı geçiş butonlarını sunar.
  - Prop olarak opsiyonel `moduleTitle?: string` ve `plannedOrder?: number` alabilir; böylece aynı bileşen tüm yapım aşamasındaki sayfalarda yeniden kullanılır.
- **Ortak Bileşen**: `ComingSoonScreen` (`packages/app/features/coming-soon/ComingSoonScreen.tsx`)

### 4.1. Tanıtıcı Landing (`packages/app/features/landing`)

- **Çalışma Mantığı**: Kullanıcının oyunu sosyal medya hesabına bağlayıp bağlamadığını interaktif soruyla (`#btn-linked-yes` / `#btn-linked-no`) kontrol eder. Bağlı değilse telefon hazırlık adımlarını gösterir, bağlıysa doğrudan Desktop App indirme kartına kaydırır. SSS akordeonları ve işletim sistemi indirme butonları (`Windows .exe` / `macOS .dmg`) buradadır.
- **Bileşenler**: `LandingHero`, `HowItWorksGrid`, `AccountLinkChecker`, `DesktopDownloadCard`, `SecurityChecklist`, `FaqAccordion`.
- **Endpoint'ler**:
  - `GET /api/v1/landing/releases` (son Electron sürüm, SHA-256, dosya boyutu)
  - `GET /api/v1/landing/faqs?locale=tr`

### 4.2. Ortak App Shell &amp; Kompakt Header (`packages/ui/src/layouts/AppShellLayout`)

- **Çalışma Mantığı**:
  - **Masaüstü (`apps/next` ≥1024px)**: 2 satırlı kompakt header. Üst satırda marka, arama input'u, köy bakiye butonu (`1.240 T-Cash` — giriş yapılmamışsa **Giriş Yap** butonu) ve sepet sayacı yer alır.
    - Köy butonuna tıklandığında `VillagePopover` açılır (Köy ID, Seviye, Kooperatif, Altın).
    - **Sepetim butonuna tıklandığında** doğrudan sayfadan çıkmadan **`CartPreviewPopover` (Mini Sepet Ön Gösterim)** açılır (`SepetOnGosterim`). Kullanıcı bu ön gösterim içinden adet güncelleyebilir, ara toplamı görebilir ve **"Sepete Git"** veya **"Ödemeye Geç"** (misafirse `LoginModal` tetikler) butonlarına basabilir. Kullanıcı zaten `Sepet` sayfasındaysa popover açılmaz.
    - Alt satırda 6 kategori linki bulunur.
  - **Mobil Web &amp; Expo (`apps/expo` / `<1024px`)**: Üst satırda marka, arama ikonu, bakiye hapı (misafirse **Giriş Yap**) ve sepet ikonu; tıklanınca açılan gizli arama ve köy bilgi barı; alt satırda yatay kaydırılabilir navigasyon.
    - **Mobilde Sepet Davranışı**: Dar ekranda ekstra popover karmaşası olmaması için mobil header'daki **Sepet** butonuna basıldığında **doğrudan `Sepet` ekranına** (`SepetMobil`) yönlendirilir.
- **Ortak Bileşenler (`packages/ui/src/components/`)**: `CompactHeader`, `VillagePopover`, `CartPreviewPopover`, `CartBadge` (tüm metin ve durumlar props ile geçilir).
- **Endpoint'ler**:
  - `GET /api/v1/village/profile` (köy adı, `#TS-849201`, seviye, XP, T-Cash, altın)
  - `GET /api/v1/catalog/search?q=...`
  - `GET /api/v1/cart` (mini sepet ön gösterimi için cache'ten veya sunucudan okunur)

### 4.3. Ana Sayfa — Vitrin ve Kategoriler (`packages/app/features/store-home`)

- **Çalışma Mantığı**: Regatta sezon kampanyalarını, öne çıkan T-Cash/Altın kartlarını ve hızlı kategori geçişlerini listeler. "Sepete Ekle" aksiyonları optimistic update ile `CartContext`'i ve header'daki `#cart-count` değerini anında günceller.
- **Bileşenler**: `PromoHero`, `CategoryQuickGrid`, `FeaturedProductCard`, `TrustBadges`.
- **Endpoint'ler**:
  - `GET /api/v1/storefront/home?locale=tr`
  - `POST /api/v1/cart/items`

### 4.4. Yeşil Para ve Altın Paketleri (`packages/app/features/currency-packs`)

- **Çalışma Mantığı**: T-Cash ve Altın paketlerini sekmeli (`Tabs`: Tümü / Yeşil Para / Altın) yapıda gösterir. Bonus oranları (`%20 Bonus` vb.) `Badge` bileşeniyle vurgulanır; miktar ve paket seçimi doğrudan sepete eklenir.
- **Bileşenler**: `CurrencyFilterTabs`, `CurrencyPackCard`, `BonusHighlightBanner`.
- **Endpoint'ler**:
  - `GET /api/v1/catalog/currency-packs?type=all|tcash|gold`
  - `POST /api/v1/cart/items`

### 4.5. İtem Pazarı — Filtreli İlanlar (`packages/app/features/item-market`)

- **Çalışma Mantığı**: Ambar (Çivi, Çekiç, Boya), Arazi Genişletme (Balta, Testere, Kürek) ve Maden ekipmanlarını kategori, fiyat aralığı ve anlık arama (`useDebounce`) ile filtreler. Her ilan kartı stok/teslimat süresini gösterir.
- **Bileşenler**: `MarketSearchInput`, `CategoryFilterChips`, `ItemListingCard`, `SortSelector`.
- **Endpoint'ler**:
  - `GET /api/v1/catalog/items?category=...&q=...&sort=...`
  - `POST /api/v1/cart/items`

### 4.6. Sepet (`packages/app/features/cart`)

- **Çalışma Mantığı**: Sepetteki ürünlerin adet artırma/azaltma/silme işlemlerini, kupon kodu uygulamasını ve toplam tutar (`tabular-nums`) hesabını yönetir. Köy ID doğrulaması geçerli değilse kullanıcıyı ödeme öncesi uyarır.
- **Bileşenler**: `CartItemRow`, `CouponInput`, `OrderSummaryCard`.
- **Endpoint'ler**:
  - `GET /api/v1/cart`
  - `PATCH /api/v1/cart/items/:itemId`
  - `DELETE /api/v1/cart/items/:itemId`
  - `POST /api/v1/cart/coupon`

### 4.7. Ödeme (`packages/app/features/checkout`)

- **Çalışma Mantığı**: Kart bilgileri (iyzico / Visa / Mastercard / Troy), 3D Secure yönlendirmesi ve ödeme durumlarını (loading, validation error, declined) yönetir. Başarılı ödemede sepet sıfırlanır ve sipariş `in_depot` olarak oluşturulur.
- **Tasarım Önizleme Notu (Kritik)**: Tasarım ekranının (`Odeme.html`) üst kısmında yer alan **"Ödeme Durumu Önizleme"** simülasyon çubuğu (*Normal Kart Formu*, *Uyarı: Yetersiz Bakiye*, *Uyarı: Kart Bilgileri Hatalı*, *Uyarı: 3D Secure Başarısız*) yalnızca tasarımda hata durumlarını tek ekranda incelemek içindir. **Canlı uygulamada (Next.js &amp; Expo) bu üst çubuk kesinlikle kodlanmamalıdır**; `PaymentStatusBanner` ve form içi kırmızı hata mesajları yalnızca gerçek form doğrulama hatası veya banka/API hatası döndüğünde otomatik olarak gösterilmelidir.
- **Bileşenler**: `PaymentMethodSelector`, `CardForm`, `CheckoutSummary`, `PaymentStatusBanner`.
- **Endpoint'ler**:
  - `POST /api/v1/checkout/initialize`
  - `POST /api/v1/checkout/confirm`

### 4.8. Ödeme Başarılı &amp; Köy Senkronizasyonu (`packages/app/features/sync-success`)

- **Çalışma Mantığı**: Ödeme sonrası sipariş numarasını, güncellenen T-Cash/Altın bakiyesini ve Desktop App senkronizasyon durumunu (`pending` → `syncing` → `synced`) gerçek zamanlı (polling veya WebSocket) gösterir.
- **Bileşenler**: `SuccessReceiptCard`, `SyncProgressStepper`, `OpenDesktopAppCta`.
- **Endpoint'ler**:
  - `GET /api/v1/orders/:orderId`
  - `GET /api/v1/sync/status/:orderId`
  - `POST /api/v1/sync/trigger`

### 4.9. Otomasyon &amp; Ambar Akışları (`packages/app/features/automation-depot`)

Tüm otomasyon ekranları ortak **4 sekmeli üst alt-navigasyon** (`AutomationSubNav`) ile birbirine bağlanır:

1. **Genel Bakış &amp; Ambar** (`OtomasyonDepo` / `OtomasyonDepoMobil`)
2. **Fabrikalar (10)** (`OtomasyonFabrikalar` / `OtomasyonFabrikalarTablo`) — *Fabrika detay ekranına geçiş bu sekme altından yapılır; alt menüde ayrı sekme olarak yer almaz.*
3. **Tarım &amp; Hasat** (`OtomasyonTarim`)
4. **Taşıtlar &amp; Lojistik** (`OtomasyonTasitlar`)

#### 4.9.1. Genel Bakış &amp; Ambar (`OtomasyonDepo` / `OtomasyonDepoMobil`)

- **Çalışma Mantığı**:
  - **Sadeleştirilmiş Modül Özeti (3 Kart)**: Kullanıcıyı karmaşaya boğmadan **Fabrikalar** (`10` aktif fabrika / hız çarpanı), **Tarım &amp; Hasat** (ekili/hazır tarla özeti) ve **Taşıtlar &amp; Lojistik** (Tren, Uçak, Gemi durumu) kartlarını gösterir; her kart ilgili alt ekrana hızlı geçiş sağlar.
  - **Sepet-Benzeri Pazar Ambarı**: `Sepet` ekranıyla aynı görsel ve etkileşim düzeninde çalışır. Sol/üst alanda biriken Altın, XP, İtem ve Maden ürünleri listelenir; sağ/alt özet kartında **Cloud Paket vs. Local Paket** seçimi, **"Ambarı Yenile"** ve **"Ambardakileri Oyuna Ekle"** aksiyonları bulunur.
  - **Cloud vs. Local Modu**: Cloud Paket sunucuda zaman damgalı olarak 5 dakikada bir veya "Ambarı Yenile" ile hesaplanır; Local Paket ise Electron içinde yerel çalışır. **"Ambardakileri Oyuna Ekle"** tıklandığında Electron sync motoru tetiklenir.

#### 4.9.2. Fabrikalar — Toplu Yönetim (`OtomasyonFabrikalar` &amp; `OtomasyonFabrikalarTablo`)

- **Çalışma Mantığı**:
  - **Görünüm Değiştirici (`Kart Görünümü / Tablo Görünümü`)**: Kullanıcı tek tıkla 10 fabrikanın kart tabanlı (`OtomasyonFabrikalar`) veya yoğun tablo tabanlı (`OtomasyonFabrikalarTablo`) toplu yönetim görünümü arasında geçiş yapar.
  - **Fabrika Geneli Üretim &amp; Hız Seçimi**: Her fabrika için ayrı ayrı ham madde/adet kuyruğu yazmak yerine **fabrika geneli hız çarpanı** (`1x / 2x / 3x`) ve üretilecek ürünlerin **yatay kaydırılabilir (`scroll`)** seçici listesi sunulur; seçilen ayar o fabrikadaki tüm binalara (örn. 5 ekmek fabrikasının tamamına) toplu uygulanır.
  - **Detay Akışı (Drill-down)**: Herhangi bir fabrika kartına veya tablo satırındaki **"Detay &amp; Kuyruk"** aksiyonuna tıklandığında **`OtomasyonFabrikaDetay`** ekranı açılır; üst alt-navigasyonda **Fabrikalar (10)** sekmesi aktif kalır.

#### 4.9.3. Fabrika Detay &amp; Üretim Kuyruğu (`OtomasyonFabrikaDetay`)

- **Çalışma Mantığı**:
  - Seçili fabrikaya özel **Extra Hat** sayısı, **Sıralı / Karışık** üretim modu, **2x–3x Hız** çarpanı ve ürün bazlı kuyruk/slot önceliklendirmesini yönetir.
  - Geri dönüşte veya üst menüden **`Fabrikalar (10)`** sekmesine basıldığında toplu yönetim ekranına dönülür.

#### 4.9.4. Tarım &amp; Hasat (`OtomasyonTarim`)

- **Çalışma Mantığı**:
  - Tarla parselleri için otomatik ekim ve hasat döngüsünü yönetir. Kullanıcı ekin türünü (Buğday, Mısır, Havuç, Pamuk vb.), otomatik yeniden ekim kuralını ve hasat hızlandırma çarpanını ayarlar; toplanan ürünler doğrudan **Pazar Ambarı**'na aktarılır.

#### 4.9.5. Taşıtlar &amp; Lojistik (`OtomasyonTasitlar`)

- **Çalışma Mantığı**:
  - **Tren**, **Uçak** ve **Gemi (Ada)** hatları için otomatik kargo doldurma, otomatik gönderim ve ekstra hat/hız çarpanı kurallarını yönetir.
- **Ortak Bileşenler**: `AutomationSubNav`, `ViewModeToggle`, `DepotCartSummary`, `DepotInventoryList`, `FactoryBulkCard`, `FactoryBulkTable`, `FactoryQueueEditor`, `FarmingCycleCard`, `VehicleAutomationCard`.
- **Endpoint'ler**:
  - `GET /api/v1/depot`
  - `POST /api/v1/depot/refresh`
  - `POST /api/v1/depot/sync-to-game`
  - `GET /api/v1/automation/factories`
  - `PATCH /api/v1/automation/factories/:factoryId`
  - `PATCH /api/v1/automation/factories/:factoryId/queue`
  - `PATCH /api/v1/automation/farming`
  - `PATCH /api/v1/automation/vehicles/:vehicleType`

### 4.10. Arkadaşını Davet Et — Bonus Kazan (`packages/app/features/refer-earn`)

- **Çalışma Mantığı**: Township'in cihaz başına tek köy kuralına göre çalışır. Kullanıcı kendi `User ID` kodunu (`TS-849201`) kopyalar/paylaşır veya davet kodunu girer. Sunucu `device_fingerprint` kontrolü yaparak çift taraflı (`+150 T-Cash`, `+25.000 Altın`) ödül tanımlar.
- **Bileşenler**: `ReferralCodeCard`, `RedeemReferralForm`, `ReferralHistoryList`, `RewardBreakdownCard`.
- **Endpoint'ler**:
  - `GET /api/v1/referrals/me`
  - `POST /api/v1/referrals/redeem`

### 4.11. Sosyal Akış ve Kooperatif Yardım (`packages/app/features/social-coop`)

- **Çalışma Mantığı**: Kooperatif üyelerinin köy fotoğrafı paylaşmasını, beğeni/yorum etkileşimlerini ve tren/uçak yardım taleplerini listeler.
- **Bileşenler**: `PostComposer`, `SocialFeedCard`, `CoopHelpRequestCard`.
- **Endpoint'ler**:
  - `GET /api/v1/social/feed?coopId=...`
  - `POST /api/v1/social/posts`
  - `POST /api/v1/social/help-requests/:requestId/fulfill`

### 4.12. Yasal Metinler, Çerez Ayarları &amp; İlk Giriş Bandı (`packages/app/features/legal` &amp; `packages/common`)

- **Çalışma Mantığı**: İlk girişte `CookieConsentProvider` yalnızca bir kez alt bant gösterir; tercih kaydedildiğinde (`localStorage` / `AsyncStorage`) bir daha çıkmaz. Tüm sözleşmeler (Hakkımızda, Mesafeli Satış, Ön Bilgilendirme, Gizlilik, Teslimat/İade, Çerez Ayarları) tek merkezli sekmeli sayfada i18n desteğiyle sunulur.
- **Endpoint'ler**:
  - `GET /api/v1/legal/documents?locale=tr`
  - `POST /api/v1/legal/cookie-preferences`

### 4.13. Desktop App Kabuğu (`apps/electron` + `packages/app/features/desktop-shell`)

- **Çalışma Mantığı**: Electron `main.ts` süreci Township oyununun açık olup olmadığını denetler (`Process Guard`), yerel kayıt yolunu tespit eder ve `preload.ts` üzerinden UI katmanına durum bildirir. Kullanıcı tek tıkla ambarı oyuna aktarır veya Local Paket otomasyonunu çalıştırır.
- **IPC &amp; API Endpoint'leri**:
  - Electron IPC: `app:check-game-running`, `sync:backup-village`, `sync:apply-depot`
  - Backend API: `POST /api/v1/desktop/pair`, `POST /api/v1/desktop/sync-ack`

---

## 5. Font Yükleme ve `packages/config/src/fonts.ts` Kurulumu

`DESIGN.md` tasarım sisteminde Türkçe karakter desteği tam olan **DM Sans** (ağırlıklar: `400`, `600`, `700`) ana arayüz yazı tipi, **JetBrains Mono** (ağırlık: `600`, `tabular-nums`) ise fiyat, stok ve sipariş kodları için kullanılır. Township oyun içi ikonları (`icon-cash.svg`, `icon-cost.svg`, `icon-price.svg`, `icon-time.svg`, `icon-townlevel.svg`, `icon-xp.svg` vb.) ise **`/clients/apps/next/public/icons/`** altında vektörel SVG olarak tutulur (detaylar için **Bölüm 6**).

### 5.1. Font İndirme ve Platform Bazlı Yükleme (Tamagui Web + Mobil)

> **İlk Kurulum Adımı:** Ekranlar kodlanmadan önce `DM Sans` (`400`, `600`, `700`) ve `JetBrains Mono` (`600`) font dosyaları (`.ttf` / `.woff2`) indirilip **`/clients/apps/next/public/fonts/`** (`apps/next/public/fonts/`) klasörüne konur. Ardından Tamagui üzerinden **hem Web (`apps/next`) hem de Mobil (`apps/expo`)** uygulamalarına yüklenir:

- **Next.js / Web (`apps/next/app/layout.tsx`)**: `/clients/apps/next/public/fonts/` altındaki yerel font dosyaları `next/font/local` ile yüklenir ve CSS değişkenleri Tamagui/Tailwind'e bağlanır:
  ```ts
  import localFont from 'next/font/local'

  export const dmSans = localFont({
    src: [
      { path: '../public/fonts/DMSans-Regular.ttf', weight: '400', style: 'normal' },
      { path: '../public/fonts/DMSans-SemiBold.ttf', weight: '600', style: 'normal' },
      { path: '../public/fonts/DMSans-Bold.ttf', weight: '700', style: 'normal' },
    ],
    variable: '--font-dm-sans',
  })

  export const jetbrainsMono = localFont({
    src: [
      { path: '../public/fonts/JetBrainsMono-SemiBold.ttf', weight: '600', style: 'normal' },
    ],
    variable: '--font-jetbrains-mono',
  })
  ```
- **Expo / Mobil (`apps/expo/app/_layout.tsx`)**: Aynı `/clients/apps/next/public/fonts/` klasörüne indirilen font dosyaları `expo-font` (`useFonts`) ile yüklenir ve `packages/config/src/fonts.ts` içindeki `face` isimleriyle (`DMSans_400Regular`, `DMSans_600SemiBold`, `DMSans_700Bold`, `JetBrainsMono_600SemiBold`) Tamagui'ye tanıtılır:
  ```ts
  import { useFonts } from 'expo-font'

  const [fontsLoaded] = useFonts({
    DMSans_400Regular: require('../../next/public/fonts/DMSans-Regular.ttf'),
    DMSans_600SemiBold: require('../../next/public/fonts/DMSans-SemiBold.ttf'),
    DMSans_700Bold: require('../../next/public/fonts/DMSans-Bold.ttf'),
    JetBrainsMono_600SemiBold: require('../../next/public/fonts/JetBrainsMono-SemiBold.ttf'),
  })
  ```
- **Electron (`apps/electron`)**: İnternetsiz (offline) ortamlarda da sorunsuz açılması için aynı indirilen `DM Sans` (`400/600/700`) ve `JetBrains Mono` (`600`) font dosyaları paketlenip `@font-face` ile tanımlanır.

### 5.2. `packages/config/src/fonts.ts` (Tamagui `createFont` Eşlemesi)

Tüm platformlarda aynı tipografi ölçeğini (`display-lg` 44px, `headline-lg` 28px, `headline-md` 22px, `title-lg` 18px, `title-md` 16px, `body-lg`, `body-md`, `label-md`, `label-sm`) sağlamak için `packages/config/src/fonts.ts` içinde iki Tamagui font objesi tanımlanır ve `tamagui.config.ts` içine `fonts: { heading: dmSansFont, body: dmSansFont, mono: jetbrainsMonoFont }` olarak verilir:

```ts
import { createFont } from 'tamagui'

export const dmSansFont = createFont({
  family: 'DM Sans, var(--font-dm-sans), sans-serif',
  size: {
    1: 12, // label-sm
    2: 14, // body-md / label-md
    3: 16, // title-md / body-lg
    4: 18, // title-lg
    5: 22, // headline-md
    6: 28, // headline-lg
    7: 30, // display-lg-mobile
    8: 44, // display-lg
  },
  lineHeight: {
    1: 16,
    2: 20,
    3: 22,
    4: 24,
    5: 28,
    6: 34,
    7: 34,
    8: 48,
  },
  weight: {
    4: '400',
    6: '600',
    7: '700',
  },
  face: {
    400: { normal: 'DMSans_400Regular' },
    600: { normal: 'DMSans_600SemiBold' },
    700: { normal: 'DMSans_700Bold' },
  },
})

export const jetbrainsMonoFont = createFont({
  family: 'JetBrains Mono, var(--font-jetbrains-mono), monospace',
  size: { 1: 12, 2: 14, 3: 16, 4: 18, 5: 22, 6: 28 },
  weight: { 6: '600' },
  face: {
    600: { normal: 'JetBrainsMono_600SemiBold' },
  },
})
```

---

## 6. İkon Yönetimi (Tamagui Icon Packs &amp; `/clients/apps/next/public/icons/`)

Projede tutarlı, hafif ve çapraz platform (Next.js, Expo, Electron) uyumlu ikon kullanımı için aşağıdaki öncelik sırası zorunludur:

1. **Birincil Kaynak — Tamagui Icon Packs (`@tamagui/lucide-icons`)**:
   - Arama, sepet, kapatma, ok, ayarlar, kilit, yenileme, filtre, bildirim gibi tüm standart arayüz ikonları için **Tamagui Icon Packs** (`@tamagui/lucide-icons` vb.) kullanılır.
   - Bu ikonlar `packages/ui` ve `packages/app` içinde doğrudan Tamagui tema renk token'larıyla (`color="$onSurface"`, `color="$primary"`) render edilir.
2. **İkincil Kaynak — Özel SVG Oluşturma (`/clients/apps/next/public/icons/`)**:
   - İhtiyaç duyulan bir ikon Tamagui Icon Packs içinde **bulunamazsa**, geliştirici/AI kendi temiz vektörel `.svg` dosyasını oluşturur ve **`/clients/apps/next/public/icons/`** (`apps/next/public/icons/`) klasörüne kaydeder.
   - JSX içinde inline uzun `<svg>` blokları tekrar tekrar yazılmaz; tüm özel ikonlar bu klasörde tek merkezde yönetilir.
3. **Township Oyun İkonları (`/clients/apps/next/public/icons/`)**:
   - Township evrenine ait **tüm özel oyun ikonları** (`icon-cash.svg`, `icon-cost.svg`, `icon-price.svg`, `icon-time.svg`, `icon-townlevel.svg`, `icon-xp.svg`, tren/uçak/gemi/ambar/fabrika/ürün ikonları vb.) istisnasız **`/clients/apps/next/public/icons/`** klasöründe tutulur.
   - Expo ve Electron istemcileri de bu klasördeki ikon setini ortak varlık (asset) kaynağı olarak kullanır/senkronize eder.


