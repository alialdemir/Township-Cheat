'use client'

import * as Core from '../core'
import { SEVIYE_ATLAMA_TABLOSU_ITEMS, SEVIYE_ATLAMA_TABLOSU_ITEMS_2 } from './content.generated'
import { SeviyeAtlamaTablosuPart1 } from './seviye-atlama-tablosu-part-1'
import { SeviyeAtlamaTablosuPart2 } from './seviye-atlama-tablosu-part-2'
import { SeviyeAtlamaTablosuPart3 } from './seviye-atlama-tablosu-part-3'
import { SeviyeAtlamaTablosuPart4 } from './seviye-atlama-tablosu-part-4'
import { SeviyeAtlamaTablosuPart5 } from './seviye-atlama-tablosu-part-5'
import { SeviyeAtlamaTablosuPart6 } from './seviye-atlama-tablosu-part-6'
import { SeviyeAtlamaTablosuPart7 } from './seviye-atlama-tablosu-part-7'
import { SeviyeAtlamaTablosuPart8 } from './seviye-atlama-tablosu-part-8'
import { SeviyeAtlamaTablosuPart9 } from './seviye-atlama-tablosu-part-9'
import { SeviyeAtlamaTablosuPart10 } from './seviye-atlama-tablosu-part-10'
import { SeviyeAtlamaTablosuPart11 } from './seviye-atlama-tablosu-part-11'
import { SeviyeAtlamaTablosuPart12 } from './seviye-atlama-tablosu-part-12'
import { SeviyeAtlamaTablosuPart13 } from './seviye-atlama-tablosu-part-13'
import { SeviyeAtlamaTablosuPart14 } from './seviye-atlama-tablosu-part-14'
import { SeviyeAtlamaTablosuPart15 } from './seviye-atlama-tablosu-part-15'
import { SeviyeAtlamaTablosuPart16 } from './seviye-atlama-tablosu-part-16'
import { SeviyeAtlamaTablosuPart17 } from './seviye-atlama-tablosu-part-17'
import { SeviyeAtlamaTablosuPart18 } from './seviye-atlama-tablosu-part-18'
import { SeviyeAtlamaTablosuPart19 } from './seviye-atlama-tablosu-part-19'

function SeviyeAtlamaTablosuItem({ item }: { item: (typeof SEVIYE_ATLAMA_TABLOSU_ITEMS)[number] }) {
  return (
    <th
      scope="col"
      className={item.cls}
    >
      <Core.T
        v="label-md"
        tone="on-surface"
      >
        {item.label}
      </Core.T>
    </th>
  )
}

function SeviyeAtlamaTablosuItem2({
  item,
}: { item: (typeof SEVIYE_ATLAMA_TABLOSU_ITEMS_2)[number] }) {
  return (
    <td className="py-[12px] px-[16px]">
      <Core.T
        v="label-md"
        tone="on-surface"
      >
        {item.label}
      </Core.T>
    </td>
  )
}

export function SeviyeAtlamaTablosu() {
  return (
    <Core.View className="flex flex-col gap-[16px]">
      <SeviyeAtlamaTablosuPart1 />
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
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                {SEVIYE_ATLAMA_TABLOSU_ITEMS.map((item) => (
                  <SeviyeAtlamaTablosuItem
                    key={String(item.label)}
                    item={item}
                  />
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              <SeviyeAtlamaTablosuPart2 />
              <SeviyeAtlamaTablosuPart3 />
              <SeviyeAtlamaTablosuPart4 />
              <SeviyeAtlamaTablosuPart5 />
              <SeviyeAtlamaTablosuPart6 />
              <SeviyeAtlamaTablosuPart7 />
              <SeviyeAtlamaTablosuPart8 />
              <SeviyeAtlamaTablosuPart9 />
              <SeviyeAtlamaTablosuPart10 />
              <SeviyeAtlamaTablosuPart11 />
              <SeviyeAtlamaTablosuPart12 />
              <SeviyeAtlamaTablosuPart13 />
              <SeviyeAtlamaTablosuPart14 />
              <SeviyeAtlamaTablosuPart15 />
            </tbody>
          </table>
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
        <SeviyeAtlamaTablosuPart16 />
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
        <SeviyeAtlamaTablosuPart17 />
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
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                {SEVIYE_ATLAMA_TABLOSU_ITEMS_2.map((item) => (
                  <SeviyeAtlamaTablosuItem2
                    key={String(item.label)}
                    item={item}
                  />
                ))}
              </tr>
            </thead>
            <SeviyeAtlamaTablosuPart18 />
          </table>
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
        <SeviyeAtlamaTablosuPart19 />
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
  )
}
