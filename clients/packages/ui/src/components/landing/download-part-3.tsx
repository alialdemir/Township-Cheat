'use client'

import * as Core from '../core'

export function DownloadSectionPart3() {
  return (
    <Core.View className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
      <Core.Pressable className="bg-surface border border-outline-variant rounded p-[16px] flex items-center justify-between gap-[12px] hover:border-primary transition-colors flex-row shrink min-w-0">
        <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
          <Core.Icon
            name="smartphone"
            size={22}
            color="primary"
          />
          <Core.View className="flex flex-col shrink min-w-0">
            <Core.T
              v="title-md"
              tone="on-surface"
            >
              {'Telefon veya tabletten mi oynuyorsunuz?'}
            </Core.T>
            <Core.T
              v="body-md"
              tone="on-surface-variant"
            >
              {'Mobil köyünüzü bilgisayarda kullanma rehberini inceleyin.'}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.Icon
          name="arrow_forward"
          size={20}
          color="on-surface-variant"
        />
      </Core.Pressable>
      <Core.Pressable className="bg-surface border border-outline-variant rounded p-[16px] flex items-center justify-between gap-[12px] hover:border-primary transition-colors flex-row shrink min-w-0">
        <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
          <Core.Icon
            name="desktop_windows"
            size={22}
            color="primary"
          />
          <Core.View className="flex flex-col shrink min-w-0">
            <Core.T
              v="title-md"
              tone="on-surface"
            >
              {'Uygulama ilk açılışında ne olur?'}
            </Core.T>
            <Core.T
              v="body-md"
              tone="on-surface-variant"
            >
              {'Otomatik oyun kontrolü ve kurulum ekranını önizleyin.'}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.Icon
          name="arrow_forward"
          size={20}
          color="on-surface-variant"
        />
      </Core.Pressable>
    </Core.View>
  )
}
