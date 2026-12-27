'use client'

import * as Core from '../core'
import {
  REHBER_ACIKLAMASI_DESCRIPTION_ITEMS,
  REHBER_ACIKLAMASI_DESCRIPTION_ITEMS_2,
} from './content.generated'
import { RehberAciklamasiDescriptionPart1 } from './rehber-aciklamasi-description-part-1'
import { RehberAciklamasiDescriptionWikiDescription } from './rehber-aciklamasi-description-wiki-description'
import { RehberAciklamasiDescriptionPart3 } from './rehber-aciklamasi-description-part-3'
import { RehberAciklamasiDescriptionPart4 } from './rehber-aciklamasi-description-part-4'
import { RehberAciklamasiDescriptionPart5 } from './rehber-aciklamasi-description-part-5'
import { RehberAciklamasiDescriptionPart6 } from './rehber-aciklamasi-description-part-6'
import { RehberAciklamasiDescriptionPart7 } from './rehber-aciklamasi-description-part-7'
import { RehberAciklamasiDescriptionPart8 } from './rehber-aciklamasi-description-part-8'
import { RehberAciklamasiDescriptionPart9 } from './rehber-aciklamasi-description-part-9'
import { RehberAciklamasiDescriptionPart10 } from './rehber-aciklamasi-description-part-10'
import { RehberAciklamasiDescriptionPart11 } from './rehber-aciklamasi-description-part-11'
import { RehberAciklamasiDescriptionPart12 } from './rehber-aciklamasi-description-part-12'
import { RehberAciklamasiDescriptionPart13 } from './rehber-aciklamasi-description-part-13'
import { RehberAciklamasiDescriptionPart14 } from './rehber-aciklamasi-description-part-14'
import { RehberAciklamasiDescriptionPart15 } from './rehber-aciklamasi-description-part-15'
import { RehberAciklamasiDescriptionPart16 } from './rehber-aciklamasi-description-part-16'
import { RehberAciklamasiDescriptionPart17 } from './rehber-aciklamasi-description-part-17'
import { RehberAciklamasiDescriptionPart18 } from './rehber-aciklamasi-description-part-18'
import { RehberAciklamasiDescriptionPart19 } from './rehber-aciklamasi-description-part-19'
import { RehberAciklamasiDescriptionPart20 } from './rehber-aciklamasi-description-part-20'
import { RehberAciklamasiDescriptionPart21 } from './rehber-aciklamasi-description-part-21'
import { RehberAciklamasiDescriptionICindekiler } from './rehber-aciklamasi-description-i-cindekiler'
import { RehberAciklamasiDescriptionPart23 } from './rehber-aciklamasi-description-part-23'

function RehberAciklamasiDescriptionItem({
  item,
}: { item: (typeof REHBER_ACIKLAMASI_DESCRIPTION_ITEMS)[number] }) {
  return (
    <Core.T
      v="label-md"
      tone="on-surface"
      className={item.cls}
    >
      {item.label}
    </Core.T>
  )
}

function RehberAciklamasiDescriptionItem2({
  item,
}: { item: (typeof REHBER_ACIKLAMASI_DESCRIPTION_ITEMS_2)[number] }) {
  return (
    <Core.T
      v="label-md"
      tone="on-surface"
      className="py-[12px] px-[16px]"
    >
      {item.label}
    </Core.T>
  )
}

export function RehberAciklamasiDescription({ goTo }: { goTo: (id: string) => void }) {
  return (
    <Core.View className="flex flex-col gap-[16px]">
      <RehberAciklamasiDescriptionPart1 />
      <Core.View className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-[24px] items-start">
        <Core.View className="min-w-0 flex flex-col gap-[16px] shrink min-w-0">
          <RehberAciklamasiDescriptionWikiDescription />
          <Core.View
            className="w-full min-h-[88px] bg-surface-container border border-dashed border-outline-variant rounded px-[16px] py-[12px] flex items-center justify-between gap-[16px] flex-row"
            id="wiki-ad-top"
          >
            <Core.View className="flex items-center gap-[12px] min-w-0 flex-row shrink min-w-0">
              <Core.T
                v="mono"
                tone="on-surface-variant"
                className="px-[8px] py-[2px] rounded bg-surface border border-outline-variant shrink-0"
              >
                {'REKLAM'}
              </Core.T>
              <Core.View className="flex flex-col min-w-0 shrink min-w-0">
                <Core.T
                  v="title-md"
                  tone="on-surface"
                  className="truncate"
                >
                  {'Sponsorlu Alan / Banner Reklam (728×90)'}
                </Core.T>
                <Core.T
                  v="body-md"
                  tone="on-surface-variant"
                  className="truncate"
                >
                  {'Wiki üst yatay reklam yerleşimi — AdSense / özel kampanya alanı'}
                </Core.T>
              </Core.View>
            </Core.View>
            <Core.T
              v="mono"
              tone="on-surface-variant"
              className="shrink-0 hidden sm:inline"
            >
              {'728 × 90 px'}
            </Core.T>
          </Core.View>
          <Core.View
            className="wiki-panel flex flex-col gap-[16px]"
            id="panel-levels"
          >
            <Core.View className="flex flex-wrap items-center justify-between gap-[8px] flex-row">
              <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
                {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
                <Core.T
                  role="heading"
                  aria-level={2}
                  v="headline-md"
                  tone="on-surface"
                >
                  {'Seviye Atlama Tablosu (Level Up)'}
                </Core.T>
                <Core.T
                  v="body-md"
                  tone="on-surface-variant"
                >
                  {
                    'Her seviyede gereken XP, kazanılan Altın/T-Cash ödülleri ve yeni açılan tarım, fabrika, ev ve özel yapılar.'
                  }
                </Core.T>
              </Core.View>
              <Core.View className="px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0">
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                >
                  {'Gösterilen:'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                  className="tabular-nums"
                >
                  {'14'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                >
                  {'seviye'}
                </Core.T>
              </Core.View>
            </Core.View>
            <Core.View className="overflow-x-auto border border-outline-variant rounded bg-surface">
              <Core.View className="w-full text-left border-collapse">
                <Core.View>
                  <Core.View className="bg-surface-container-low border-b border-outline-variant">
                    {REHBER_ACIKLAMASI_DESCRIPTION_ITEMS.map((item) => (
                      <RehberAciklamasiDescriptionItem
                        key={String(item.label)}
                        item={item}
                      />
                    ))}
                  </Core.View>
                </Core.View>
                <Core.View className="divide-y divide-outline-variant">
                  <RehberAciklamasiDescriptionPart3 />
                  <RehberAciklamasiDescriptionPart4 />
                  <RehberAciklamasiDescriptionPart5 />
                  <RehberAciklamasiDescriptionPart6 />
                  <RehberAciklamasiDescriptionPart7 />
                  <RehberAciklamasiDescriptionPart8 />
                  <RehberAciklamasiDescriptionPart9 />
                  <RehberAciklamasiDescriptionPart10 />
                  <RehberAciklamasiDescriptionPart11 />
                  <RehberAciklamasiDescriptionPart12 />
                  <RehberAciklamasiDescriptionPart13 />
                  <RehberAciklamasiDescriptionPart14 />
                  <RehberAciklamasiDescriptionPart15 />
                  <RehberAciklamasiDescriptionPart16 />
                </Core.View>
              </Core.View>
            </Core.View>
          </Core.View>
          <Core.View
            className="wiki-panel flex flex-col gap-[16px]"
            id="panel-houses"
          >
            <Core.View className="flex flex-wrap items-center justify-between gap-[8px] flex-row">
              <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
                {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
                <Core.T
                  role="heading"
                  aria-level={2}
                  v="headline-md"
                  tone="on-surface"
                >
                  {'Evler ve Nüfus Rehberi (Houses)'}
                </Core.T>
                <Core.T
                  v="body-md"
                  tone="on-surface-variant"
                >
                  {
                    'Kasaba nüfusunu artıran tüm konutların açılış seviyeleri, maksimum adetleri, inşaat maliyetleri ve süreleri.'
                  }
                </Core.T>
              </Core.View>
              <Core.View className="px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0">
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                >
                  {'Gösterilen:'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                  className="tabular-nums"
                >
                  {'10'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                >
                  {'ev türü'}
                </Core.T>
              </Core.View>
            </Core.View>
            <RehberAciklamasiDescriptionPart17 />
          </Core.View>
          <Core.View
            className="wiki-panel flex flex-col gap-[16px]"
            id="panel-factories"
          >
            <Core.View className="flex flex-wrap items-center justify-between gap-[8px] flex-row">
              <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
                {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
                <Core.T
                  role="heading"
                  aria-level={2}
                  v="headline-md"
                  tone="on-surface"
                >
                  {'Fabrikalar ve Üretim Tarifleri'}
                </Core.T>
                <Core.T
                  v="body-md"
                  tone="on-surface-variant"
                >
                  {
                    'Her fabrikanın açılış seviyesi, inşaat bedeli ve içinde üretilen ürünlerin malzeme ile süre gereksinimleri.'
                  }
                </Core.T>
              </Core.View>
              <Core.View className="px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0">
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                >
                  {'Gösterilen:'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                  className="tabular-nums"
                >
                  {'8'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                >
                  {'ürün tarifi'}
                </Core.T>
              </Core.View>
            </Core.View>
            <RehberAciklamasiDescriptionPart18 />
          </Core.View>
          <Core.View
            className="wiki-panel flex flex-col gap-[16px]"
            id="panel-mine"
          >
            <Core.View className="flex flex-wrap items-center justify-between gap-[8px] flex-row">
              <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
                {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
                <Core.T
                  role="heading"
                  aria-level={2}
                  v="headline-md"
                  tone="on-surface"
                >
                  {'Maden Araçları ve Dökümhane Külçeleri'}
                </Core.T>
                <Core.T
                  v="body-md"
                  tone="on-surface-variant"
                >
                  {
                    'Maden 21. seviyede açılır. Dökümhane külçeleri Sanayi Akademisi fabrika geliştirmeleri için kullanılır.'
                  }
                </Core.T>
              </Core.View>
              <Core.View className="px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0">
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                >
                  {'Gösterilen:'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                  className="tabular-nums"
                >
                  {'7'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                >
                  {'kayıt'}
                </Core.T>
              </Core.View>
            </Core.View>
            <Core.View className="overflow-x-auto border border-outline-variant rounded bg-surface">
              <Core.View className="w-full text-left border-collapse">
                <Core.View>
                  <Core.View className="bg-surface-container-low border-b border-outline-variant">
                    {REHBER_ACIKLAMASI_DESCRIPTION_ITEMS_2.map((item) => (
                      <RehberAciklamasiDescriptionItem2
                        key={String(item.label)}
                        item={item}
                      />
                    ))}
                  </Core.View>
                </Core.View>
                <RehberAciklamasiDescriptionPart19 />
              </Core.View>
            </Core.View>
          </Core.View>
          <Core.View
            className="wiki-panel flex flex-col gap-[16px]"
            id="panel-crops"
          >
            <Core.View className="flex flex-wrap items-center justify-between gap-[8px] flex-row">
              <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
                {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
                <Core.T
                  role="heading"
                  aria-level={2}
                  v="headline-md"
                  tone="on-surface"
                >
                  {'Tarım ve Ekinler'}
                </Core.T>
                <Core.T
                  v="body-md"
                  tone="on-surface-variant"
                >
                  {
                    'Tarlalarda yetiştirilen ürünlerin açılış seviyesi, ekim maliyeti, büyüme süresi ve satış fiyatları.'
                  }
                </Core.T>
              </Core.View>
              <Core.View className="px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0">
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                >
                  {'Gösterilen:'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                  className="tabular-nums"
                >
                  {'4'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                >
                  {'ekin'}
                </Core.T>
              </Core.View>
            </Core.View>
            <RehberAciklamasiDescriptionPart20 />
          </Core.View>
          <Core.View
            className="wiki-panel flex flex-col gap-[16px]"
            id="panel-achievements"
          >
            <Core.View className="flex flex-wrap items-center justify-between gap-[8px] flex-row">
              <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
                {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
                <Core.T
                  role="heading"
                  aria-level={2}
                  v="headline-md"
                  tone="on-surface"
                >
                  {'Başarımlar (Achievements) — Tüm Detaylar'}
                </Core.T>
                <Core.T
                  v="body-md"
                  tone="on-surface-variant"
                >
                  {
                    'Belediye Binası üzerinden takip edilen 4 kademeli (I–IV) başarımlar, hedef miktarları ve T-Cash / XP ödülleri.'
                  }
                </Core.T>
              </Core.View>
              <Core.View className="px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0">
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                >
                  {'Gösterilen:'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                  className="tabular-nums"
                >
                  {'10'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                >
                  {'başarım'}
                </Core.T>
              </Core.View>
            </Core.View>
            <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-col gap-[8px]">
              {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
              <Core.T
                role="heading"
                aria-level={3}
                v="title-md"
                tone="on-surface"
              >
                {'Başarımlar Hakkında (Achievements Information)'}
              </Core.T>
              <Core.T
                v="body-md"
                tone="on-surface-variant"
                className="text-pretty"
              >
                {
                  'Başarımlar, Belediye Binası (Town Hall) yapısını inşa ettiğinizde açılır. Toplam 51 farklı başarımın her biri I, II, III ve IV olmak üzere 4 yıldız kademesinden oluşur; her kademe tamamlandığında T-Cash ve XP ödülü verir. Kademeler tamamlandıkça Belediye Binası kubbe rengi bronzdan elmasa yükselir.'
                }
              </Core.T>
            </Core.View>
            <RehberAciklamasiDescriptionPart21 />
          </Core.View>
          <Core.View
            className="bg-surface-container-low border border-outline-variant rounded p-[32px] text-center flex flex-col items-center gap-[8px]"
            id="wiki-empty-state"
          >
            <Core.Icon
              name="search_off"
              size={20}
              color="on-surface-variant"
            />
            <Core.T
              v="title-md"
              tone="on-surface"
            >
              {'Eşleşen Wiki kaydı bulunamadı'}
            </Core.T>
            <Core.T
              v="body-md"
              tone="on-surface-variant"
            >
              {'Arama terimini temizleyin veya farklı bir seviye aralığı seçin.'}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.View className="flex flex-col gap-[16px] lg:sticky lg:top-[96px] shrink min-w-0">
          <RehberAciklamasiDescriptionICindekiler goTo={goTo} />
          <Core.View className="w-full min-h-[252px] bg-surface-container border border-dashed border-outline-variant rounded p-[16px] flex flex-col items-center justify-center text-center gap-[8px]">
            <Core.T
              v="mono"
              tone="on-surface-variant"
              className="px-[8px] py-[2px] rounded bg-surface border border-outline-variant"
            >
              {'REKLAM ALANI · 300×250'}
            </Core.T>
            <Core.T
              v="title-md"
              tone="on-surface"
            >
              {'Sponsorlu İçerik / Yan Banner'}
            </Core.T>
            <Core.T
              v="body-md"
              tone="on-surface-variant"
              className="max-w-[240px]"
            >
              {'Medium Rectangle (300×250 px) masaüstü Wiki sağ kenar çubuğu reklam yerleşimi.'}
            </Core.T>
          </Core.View>
          <RehberAciklamasiDescriptionPart23 />
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
