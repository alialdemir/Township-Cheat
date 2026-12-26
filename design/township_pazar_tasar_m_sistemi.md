---
name: "Township Market — Tasarım Sistemi"
description: "Township Yeşil Para, Altın ve oyun içi item satış mağazası için yüksek kontrastlı, yapılandırılmış ve neşeli e-ticaret tasarım sistemi."
---

## Overview

Township Market, Kopazar tarzı e-pin ve oyun içi eşya mağazalarının hızını ve güven veren yapısını, Township oyununun renkli kasaba ekonomisiyle birleştiren doğrudan satış odaklı bir web mağazasıdır. Aydınlık mod varsayılandır. Beyaz zemin üzerinde zümrüt yeşili (Yeşil Para / T-Cash), sıcak altın sarısı (Altın Sikke) ve yüksek kontrastlı kampanya etiketleri kullanılarak oyuncuların aradığı paketi veya malzemeyi saniyeler içinde bulup sepete eklemesi hedeflenir.

## Colors

Renk paleti, Township'in temel oyun içi para birimleri olan Yeşil Para (zümrüt yeşili) ve Altın Sikke (sıcak kehribar/altın) tonlarından türetilmiştir. Kampanya ve indirim etiketleri için canlı mercan-kırmızı vurgu kullanılır. Durum renkleri (`success`, `warning`, `info`) yalnızca stok, teslimat ve uyarı bildirimlerinde kullanılır.

```yaml
colors:
  success: "#006A38"
  on-success: "#FFFFFF"
  warning: "#904D00"
  on-warning: "#FFFFFF"
  info: "#0369A1"
  on-info: "#FFFFFF"
  light:
    primary: "#006A38"
    on-primary: "#FFFFFF"
    primary-container: "#008648"
    on-primary-container: "#F6FFF4"
    secondary: "#904D00"
    on-secondary: "#FFFFFF"
    secondary-container: "#FE932C"
    on-secondary-container: "#663500"
    tertiary: "#BA0035"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#E21E49"
    on-tertiary-container: "#FFFBFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#171D18"
    surface: "#FFFFFF"
    surface-dim: "#D6DCD3"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#EFF5ED"
    surface-container: "#EAF0E7"
    surface-container-high: "#E4EAE1"
    surface-container-highest: "#DEE4DC"
    on-surface: "#171D18"
    surface-variant: "#D9E6D8"
    on-surface-variant: "#3E4A40"
    outline: "#6E7A6F"
    outline-variant: "#BDCABD"
    inverse-surface: "#2C322C"
    inverse-on-surface: "#EDF2EA"
    inverse-primary: "#70DC93"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#70DC93"
    on-primary: "#00391B"
    primary-container: "#35A462"
    on-primary-container: "#000B03"
    secondary: "#FFB77D"
    on-secondary: "#4D2600"
    secondary-container: "#D97707"
    on-secondary-container: "#3C1C00"
    tertiary: "#FFB3B6"
    on-tertiary: "#68001A"
    tertiary-container: "#FF5168"
    on-tertiary-container: "#1A0003"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0F1510"
    on-background: "#DEE4DC"
    surface: "#0F1510"
    surface-dim: "#0F1510"
    surface-bright: "#353B35"
    surface-container-lowest: "#0A100B"
    surface-container-low: "#171D18"
    surface-container: "#1B211C"
    surface-container-high: "#252B26"
    surface-container-highest: "#303631"
    on-surface: "#DEE4DC"
    surface-variant: "#3E4A40"
    on-surface-variant: "#BDCABD"
    outline: "#889488"
    outline-variant: "#3E4A40"
    inverse-surface: "#DEE4DC"
    inverse-on-surface: "#2C322C"
    inverse-primary: "#006D39"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

Türkçe karakter desteği tam olan **DM Sans**, sıkı harf aralıklı güçlü başlıklar ve net okunabilir gövde metinleri için ana yazı tipidir. Fiyatlar, stok adetleri ve sipariş kodları için **JetBrains Mono** (`tabular-nums` ile birlikte) kullanılır.

```yaml
typography:
  display-lg:
    fontFamily: "DM Sans"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "DM Sans"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "DM Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "DM Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Masaüstü düzeni maksimum `1280px` genişliğinde sabit kilitli 4 sütunlu modüler mağaza ızgarasına dayanır. İtem Pazarı gibi filtreli listelerde `280px` sol filtre sütunu ve `3` sütunlu ürün ızgarası kullanılır. Tüm boşluklar `8px` temel adımının (mikro ayarlar için `4px`) katlarıdır.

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

Gölgesiz, düz ve net bir katmanlama yaklaşımı benimsenir. Ürün görselleri `surface-container-low` renkli gölgesiz kare kutular içinde yer alır; kartlar ve modüller `1px` `outline-variant` ince çizgilerle ayrılır. Üst navigasyon çubuğu ise `2px` kalınlığında net bir alt çizgi (`on-surface`) ile sayfadan ayrılır. Bulanık cam (glassmorphism) ve ağır gölgeler kullanılmaz.

## Shapes

Statik vitrin blokları ve ürün kartları keskin `4px`–`8px` köşelere sahipken, etkileşimli gezinme bağlantıları, filtre çipleri ve birincil aksiyon butonları (`Sepete Ekle`, `Hemen Al`) `9999px` tam yuvarlatılmış kapsül (pill) formundadır. Bu kontrast, kullanıcının tıklanabilir kontrolleri anında ayırt etmesini sağlar.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Etkileşimler hızlı, mekanik ve gecikmesizdir. Buton üzerine gelme ve sekme geçişleri `100ms` içinde tepki verir; sepet veya filtre çekmecesi gibi yüzey geçişleri yumuşak bir yavaşlama eğrisi kullanır. Dekoratif sürekli animasyonlar kullanılmaz ve `prefers-reduced-motion` tercihine saygı duyulur.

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

- **Ton:** Güvenilir, net ve oyuncu dostu. Yapay abartılardan kaçınır; hızı, stok durumunu ve teslimat güvencesini doğrudan söyler.
- **Yazım:** Başlıklarda ve butonlarda net Türkçe emir/eylem ifadeleri kullanılır (`Sepete Ekle`, `Paketleri İncele`, `Filtreleri Temizle`).
- **Terimler:** `Yeşil Para (T-Cash)`, `Altın Sikke`, `Ambar Malzemesi`, `Arazi Genişletme`, `Maden Ekipmanı`, `7/24 Anında Teslimat`, `Stokta`.
- **Sayı ve Fiyat Biçimi:** Türk Lirası biçimi (`240,00 TL`, `1.450,00 TL`) ve her zaman `tabular-nums` kullanılır.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
