---
name: "Kasaba Pazarı"
description: "Township oyunu için güneşli çayır yeşili, sıcak parşömen yüzeyler ve belirgin kaynak vurgularıyla tasarlanmış web mağazası tasarım sistemi."
---

## Overview

Kasaba Pazarı, Township oyuncularının altın, yeşil para, nüfus, XP ve joker gibi oyun içi kaynakları hem hazır paketler halinde hem de kendi belirledikleri özel miktarlarla zahmetsizce satın alabildikleri aydınlık, sıcak ve dokunsal bir web mağazasıdır. Tasarım dili, klasik karanlık e-pin siteleri yerine Township'in güneşli kasaba atmosferini yansıtır: soluk çayır yeşili üst zemin, sıcak krem-parşömen alt yüzeyler, derin orman yeşili birincil mürekkep ve her kaynağın oyun içi rengine sadık (altın sarısı, T-Cash zümrüdü, nüfus gök mavisi, XP moru, joker gül pembesi) yüksek kontrastlı rozetler.

## Colors

Renk sistemi, aydınlık modda yüksek okunabilirlik ve Township görsel kimliğiyle tam uyum sağlayacak şekilde yapılandırılmıştır. Derin orman yeşili (`primary`) tüm ana eylemleri ve vurgulu başlıkları yönetirken, sıcak krem yüzeyler (`surface`, `surface-container-low`) kartların nefes almasını sağlar. Her oyun kaynağı kendi semantik token çiftine sahiptir; fonksiyonel durum renkleri (başarı, uyarı, hata) marka paletinden ayrı tutulur.

```yaml
colors:
  meadow-top: "#EBF1EC"
  on-meadow-top: "#1E1C11"
  success: "#15803D"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  light:
    primary: "#00521B"
    on-primary: "#FFFFFF"
    primary-container: "#1E6B2E"
    on-primary-container: "#9BE99D"
    secondary: "#845400"
    on-secondary: "#FFFFFF"
    secondary-container: "#FEAE39"
    on-secondary-container: "#6D4400"
    tertiary: "#004973"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#006297"
    on-tertiary-container: "#B6DBFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF9EC"
    on-background: "#1E1C11"
    surface: "#FFF9EC"
    surface-dim: "#E0DAC8"
    surface-bright: "#FFF9EC"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FAF3E1"
    surface-container: "#F4EDDC"
    surface-container-high: "#EEE8D6"
    surface-container-highest: "#E9E2D1"
    on-surface: "#1E1C11"
    surface-variant: "#DBE5D7"
    on-surface-variant: "#40493E"
    outline: "#707A6E"
    outline-variant: "#BFC9BB"
    inverse-surface: "#333025"
    inverse-on-surface: "#F7F0DF"
    inverse-primary: "#8BD88E"
    gold: "#785A00"
    on-gold: "#FFFFFF"
    gold-container: "#FFDF9A"
    on-gold-container: "#251A00"
    tcash: "#006E2D"
    on-tcash: "#FFFFFF"
    tcash-container: "#7FFC97"
    on-tcash-container: "#002109"
    population: "#006398"
    on-population: "#FFFFFF"
    population-container: "#CCE5FF"
    on-population-container: "#001D31"
    xp: "#732EE4"
    on-xp: "#FFFFFF"
    xp-container: "#EADDFF"
    on-xp-container: "#25005A"
    joker: "#BA0060"
    on-joker: "#FFFFFF"
    joker-container: "#FFD9E2"
    on-joker-container: "#3F001C"
```

## Typography

Başlıklarda sıcak ve davetkar **Source Serif 4**, navigasyon, hap etiketler, sayısal miktarlar ve gövde metinlerinde ise yüksek okunabilirlikli **Karla** kullanılır. Tüm miktar, fiyat ve bonus sayılarında hizalı tarama için `tabular-nums` uygulanır. İkon sistemi olarak `Material Symbols Outlined` varsayılandır.

```yaml
typography:
  display-lg:
    fontFamily: "Source Serif 4"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Source Serif 4"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Source Serif 4"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Source Serif 4"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Karla"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Karla"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Karla"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Karla"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Karla"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Karla"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Masaüstünde `1280px` maksimum genişliğe oturan esnek bir 12 sütunlu ızgara kullanılır; mobilde tek sütuna iner. Üstte soluk çayır yeşili (`meadow-top`) kimlik ve kategori bandı, altta ise sıcak krem (`surface`) üzerinde sol Hazır Paketler ızgarası ile sağ Özel Miktar hesaplayıcı paneli net bir görsel ayrımla yan yana durur. Tüm boşluklar 8px temel adımının katlarıdır.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hiyerarşi, ağır gölgeler yerine katmanlı yüzey tonlarıyla (`meadow-top` -> `surface` -> `surface-container-low` -> `surface-container-lowest`) ve ince `outline-variant` kenarlıklarla kurulur. Aktif veya seçili paket kartları, derin orman yeşili `primary` 2px çerçeve ve hafif sıcak taban gölgesi ile öne çıkarılır.

## Shapes

Kasaba pazarı estetiğini desteklemek için yumuşak, dokunsal köşeler kullanılır: ana paneller `20px` (`lg`), paket kartları `16px` (`md`), giriş alanları `12px` (`DEFAULT`) ve kategori sekmeleri, adım butonları ile aksiyon butonları tam hap (`full`) formundadır. Promosyon ve popülerlik etiketleri kart köşesinden hafifçe taşan rozetler halinde konumlanır.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Etkileşimler hızlı ve tatmin edicidir. Buton basımları, sekme geçişleri ve miktar artırma geri bildirimleri `100ms` içinde gerçekleşir; panel ve kart vurguları `220ms` yumuşak yavaşlama eğrisiyle oturur. Düzeni bozacak `transition-all` yerine yalnızca `transform`, `opacity` ve renk geçişleri kullanılır.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Ton:** Samimi, güven veren ve Township oyuncularının dilini konuşan (ör. "Şehir Etiketi", "Sandık Paketi", "Özel Miktar", "Anında Gönderim").
- **Büyük/Küçük Harf:** Başlıklar ve butonlar cümle düzeninde, kategori ve rozet etiketleri kısa ve net.
- **Buton Etiketleri:** Sonucu açıkça söyleyen fiil ifadeleri ("Paketi Seç", "+1.000 Ekle", "Siparişi Onayla").
- **Sayı Formatı:** Türkçe binlik ayırıcı nokta (`10.000 Altın`, `1.000 Yeşil Para`) ve net TL/birim fiyatı (`₺49,90`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
