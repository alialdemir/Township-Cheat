'use client'

import * as Core from '../core'
import { FI_YAT_VE_ITEMS_2 } from './content.generated'

export function FiYatVe() {
  const columns = [
    {
      key: 'title',
      label: 'Paket Adı',
      textClassName: 'font-title text-title-md text-on-surface',
    },
    {
      key: 'description',
      label: 'İçerik / Bonus',
      textClassName: 'text-body-md text-on-surface-variant',
    },
    {
      key: 'delivery',
      label: 'Teslimat Süresi',
      textClassName: 'text-body-md text-on-surface-variant',
    },
    {
      key: 'stock',
      label: 'Stok Durumu',
      textClassName: 'text-body-md text-on-surface-variant',
    },
    {
      key: 'price',
      label: 'Güncel Fiyat',
      align: 'right',
      textClassName: 'font-mono text-mono-md text-on-surface tabular-nums',
    },
  ]

  const data = FI_YAT_VE_ITEMS_2.map((item, index) => ({
    title: item.title,
    description: item.description,
    delivery: '7/24 Anında',
    stock: (
      <Core.T v="label-md" tone="primary">
        {'Stokta'}
      </Core.T>
    ),
    price: item.step,
    ...(index === 1 ? { className: 'bg-surface-container-low' } : {}),
  }))

  return (
    <Core.View className="flex flex-col gap-[16px]">
      {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
      <Core.T
        role="heading"
        aria-level={2}
        v="headline-md"
        tone="on-surface"
        id="ozet-tablo-baslik"
      >
        {'FİYAT VE TESLİMAT ÖZETİ'}
      </Core.T>
      {/* burası değişeecek yeni table gelecek <DataTable columns={columns} data={data} /> */}
    </Core.View>
  )
}
