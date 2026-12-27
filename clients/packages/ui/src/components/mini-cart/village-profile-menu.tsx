'use client'

import { useState } from 'react'
import * as Core from '../core'
import { Image } from 'tamagui'

export function VillageProfileMenu() {
  const [open, setOpen] = useState(false)

  return (
    <Core.View className="relative hidden lg:block">
      {/* Trigger */}
      <Core.Pressable
        onPress={() => setOpen((prev) => !prev)}
        className="flex items-center gap-[10px] px-[12px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container transition-colors flex-row shrink-0"
      >
        <Core.View className="flex items-center gap-[4px] flex-row shrink-0">
          <Core.Icon
            name="cottage"
            size={20}
            color="primary"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="max-w-[80px] truncate shrink"
          >
            {'YeşilVadi'}
          </Core.T>
        </Core.View>

        <Core.View className="w-px h-3.5 bg-outline-variant" />

        <Core.View className="flex items-center gap-[4px] flex-row">
          <Image
            src="/icons/9fc02f16-6d1a-5826-adfc-0883f019b468.svg"
            alt=""
            className="w-4 h-4 shrink-0"
          />
          <Core.T
            v="mono"
            tone="secondary"
          >
            {'425.800 Altın'}
          </Core.T>
        </Core.View>

        <Core.View className="w-px h-3.5 bg-outline-variant" />

        <Core.View className="flex items-center gap-[4px] flex-row">
          <Image
            src="/icons/4bcaacc8-d34c-5f15-9f81-3ba3240a0604.svg"
            alt=""
            className="w-4 h-4 shrink-0"
          />
          <Core.T
            v="mono"
            tone="primary"
          >
            {'1.240 T-Cash'}
          </Core.T>
        </Core.View>

        <Core.View className="w-px h-3.5 bg-outline-variant" />

        <Core.View className="flex items-center gap-[4px] flex-row">
          <Image
            src="/icons/3537119a-d031-5aec-abcb-f57b5c733a12.png"
            alt=""
            className="w-4 h-4 object-contain shrink-0"
          />
          <Core.T
            v="mono"
            tone="primary"
          >
            {'250 TM'}
          </Core.T>
        </Core.View>

        <Core.Icon
          name={open ? 'expand_less' : 'expand_more'}
          size={20}
          color="on-surface-variant"
        />
      </Core.Pressable>

      {open && (
        <>
          {/* Outside Click */}
          <Core.Pressable
            onPress={() => setOpen(false)}
            className="fixed inset-0 z-40"
          />

          {/* Profile Dropdown */}
          <Core.View className="absolute right-0 top-full mt-3 w-[368px] max-w-[calc(100vw-32px)] bg-surface border-2 border-on-surface rounded-lg p-4 flex flex-col gap-3 z-50 shadow-lg">
            {/* Player Info */}
            <Core.View className="flex items-center justify-between flex-row">
              <Core.View className="flex flex-col gap-0">
                <Core.T
                  v="title-md"
                  tone="on-surface"
                >
                  {'Emre Kaya'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="primary"
                >
                  {'#TS-849201'}
                </Core.T>
              </Core.View>

              <Core.View className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant">
                <Core.T
                  v="label-sm"
                  tone="primary"
                >
                  {'● Sync Aktif'}
                </Core.T>
              </Core.View>
            </Core.View>

            <Core.View className="h-px bg-outline-variant" />

            {/* Village Information */}
            <Core.View className="flex flex-col gap-2">
              <Core.View className="flex items-center justify-between flex-row">
                <Core.T
                  v="label-md"
                  tone="on-surface-variant"
                >
                  {'Köy: YeşilVadi Kasabası'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="primary"
                >
                  {'⭐ Lv. 64'}
                </Core.T>
              </Core.View>

              <Core.View className="flex items-center justify-between flex-row">
                <Core.T
                  v="label-md"
                  tone="on-surface-variant"
                >
                  {'Klan: Anadolu Kooperatifi'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="on-surface"
                >
                  {'128.450 XP'}
                </Core.T>
              </Core.View>
            </Core.View>

            {/* Balances */}
            <Core.View className="grid grid-cols-3 gap-2">
              <Core.View className="bg-surface-container-low rounded-md p-2">
                <Core.T
                  v="label-sm"
                  tone="on-surface"
                >
                  {'🪙 Altın'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="secondary"
                >
                  {'425.800'}
                </Core.T>
              </Core.View>

              <Core.View className="bg-surface-container-low rounded-md p-2">
                <Core.T
                  v="label-sm"
                  tone="on-surface"
                >
                  {'💵 T-Cash'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="primary"
                >
                  {'1.240'}
                </Core.T>
              </Core.View>

              <Core.View className="bg-surface-container-low rounded-md p-2">
                <Core.T
                  v="label-sm"
                  tone="on-surface"
                >
                  {'🪙 TM Coin'}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="primary"
                >
                  {'250 TM'}
                </Core.T>
              </Core.View>
            </Core.View>

            {/* Settings */}
            <Core.Pressable
              onPress={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-surface-container-low border border-outline-variant px-3 py-3 flex-row"
            >
              <Core.Icon
                name="settings"
                size={20}
                color="primary"
              />
              <Core.T
                v="label-md"
                tone="on-surface"
              >
                {'Köy & Otomasyon Ayarları'}
              </Core.T>
            </Core.Pressable>
          </Core.View>
        </>
      )}
    </Core.View>
  )
}
