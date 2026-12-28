'use client'

import { isMacOrWindows } from '@my/core';
import * as Core from '../core'

export function DownloadSectionCardMobileNotice() {
  if (isMacOrWindows()) {
    return <></>
  }

  return (
    <Core.View
      className="bg-surface-container-low border border-secondary rounded p-[12px] flex flex-col gap-[8px]"
      id="card-mobile-notice"
    >
      <Core.View className="flex items-center gap-[8px] flex-row">
        <Core.Icon
          name="warning"
          size={20}
          color="secondary"
        />
        <Core.T
          v="label-md"
          tone="secondary"
          className="shrink min-w-0"
        >
          {'Bilgisayar Gereklidir'}
        </Core.T>
      </Core.View>
      <Core.T
        v="label-sm"
        tone="on-surface-variant"
      >
        {
          'Desktop App Android, iPhone ve tabletlerde çalışmaz. Kurulum için bu sayfayı Windows veya macOS bilgisayarınızdan açın.'
        }
      </Core.T>
    </Core.View>
  )
}
