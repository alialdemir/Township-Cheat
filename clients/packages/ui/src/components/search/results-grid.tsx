'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { RESULTS_GRID_ITEMS } from './content.generated'
import { ResultsGridSekerFabrikasiKuyruk } from './results-grid-seker-fabrikasi-kuyruk'
import { ResultsGridSekerKamisiOto } from './results-grid-seker-kamisi-oto'
import { ResultsGridSekerFabrikasiRehberi } from './results-grid-seker-fabrikasi-rehberi'
import { ResultsGridCekicCiviAmbar } from './results-grid-cekic-civi-ambar'
import { ResultsGrid500TCash } from './results-grid-500-t-cash'
import { ResultsGrid150TmCoin } from './results-grid-150-tm-coin'
import { ResultsGridTrenHatlariLojistik } from './results-grid-tren-hatlari-lojistik'
import { ResultsGridEkmekFabrikasi } from './results-grid-ekmek-fabrikasi'

function ResultsGridItem({ item }: { item: (typeof RESULTS_GRID_ITEMS)[number] }) {
  return (
    <Core.View className="search-card bg-surface border border-outline-variant rounded p-[16px] flex flex-col justify-between gap-[12px] shrink min-w-0">
      <Core.View className="flex items-start gap-[12px] flex-row">
        <Core.View className="w-14 h-14 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
          <Image
            src={item.src}
            alt={item.alt}
            className="w-11 h-11 object-contain"
          />
        </Core.View>
        <Core.View className="flex flex-col gap-[4px] min-w-0 shrink min-w-0">
          <Core.View className="flex items-center gap-[8px] flex-row">
            <Core.T
              v="label-sm"
              tone="secondary"
              className="px-[8px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
            >
              {'İtem Pazarı'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="primary"
              className="shrink min-w-0"
            >
              {'Stokta'}
            </Core.T>
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-md"
            tone="on-surface"
          >
            {item.title}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {item.description}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center justify-between gap-[8px] pt-[12px] border-t border-outline-variant flex-row">
        <Core.T
          v="mono"
          tone="on-surface"
          className="shrink min-w-0 tabular-nums"
        >
          {item.step}
        </Core.T>
        <Core.Pressable className="flex items-center gap-[6px] px-[16px] py-[6px] rounded-full bg-primary hover:bg-primary-container transition-colors flex-row shrink min-w-0">
          <Core.Icon
            name="add_shopping_cart"
            size={20}
            color="on-primary"
          />
          <Core.T
            v="label-sm"
            tone="on-primary"
            className="shrink min-w-0"
          >
            {'Sepete Ekle'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}

export function ResultsGrid() {
  return (
    <Core.View
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px]"
      id="results-grid"
    >
      {RESULTS_GRID_ITEMS.map((item) => (
        <ResultsGridItem
          key={String(item.src)}
          item={item}
        />
      ))}
      <ResultsGridSekerFabrikasiKuyruk />
      <ResultsGridSekerKamisiOto />
      <ResultsGridSekerFabrikasiRehberi />
      <ResultsGridCekicCiviAmbar />
      <ResultsGrid500TCash />
      <ResultsGrid150TmCoin />
      <ResultsGridTrenHatlariLojistik />
      <ResultsGridEkmekFabrikasi />
    </Core.View>
  )
}
