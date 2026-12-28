'use client'

import * as Common from '../common'
import * as Core from '../core'
import { useRef, useState } from 'react'
import { DownloadSectionTownshipMarketDesktop } from './download-township-market-desktop'
import { DownloadSectionCardMobileNotice } from './download-card-mobile-notice'
import { DownloadSectionPart3 } from './download-part-3'
import { getBrowserOS } from '@my/core';

export function DownloadSection() {
  const [file, setFile] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const download = (name: string) => {
    clearTimeout(timer.current)
    setFile(name)
    timer.current = setTimeout(() => setFile(null), 3000)
  }

  return (
    <Core.View>
      <Core.View
        className="max-w-7xl mx-auto px-[24px] py-[32px] flex flex-col gap-[24px] w-full"
        id="masaustu-indir"
      >
        <Core.View className="bg-surface-container-low border-2 border-primary rounded p-[32px] grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-center">
          <DownloadSectionTownshipMarketDesktop />
          <Core.View className="lg:col-span-5 flex flex-col gap-[12px] bg-surface border border-outline-variant rounded p-[24px] shrink min-w-0">
            <Core.View
              className="flex flex-col gap-[12px]"
              id="desktop-download-box"
            >
              <Core.Pressable className="w-full flex items-center justify-center gap-[10px] rounded-full bg-primary px-[24px] py-[16px] hover:bg-primary-container transition-colors flex-row">
                <Core.Icon
                  name="download"
                  size={22}
                  color="on-primary"
                />
                <Core.T
                  v="label-lg"
                  tone="on-primary"
                  className="shrink min-w-0"
                >
                  {'Ücretsiz İndir'}
                </Core.T>
              </Core.Pressable>
              <Core.View className="flex items-center justify-between px-[4px] flex-row">
                <Core.T
                  v="mono"
                  tone="on-surface-variant"
                  className="shrink min-w-0"
                >
                  {
                    getBrowserOS() === 'windows'
                      ? 'Windows 10/11 için otomatik algılandı (.exe)'
                      : getBrowserOS() === 'macos'
                        ? 'macOS için otomatik algılandı (.dmg)'
                        : 'Cihazınız için uygun sürümü seçin.'
                  }
                </Core.T>
              </Core.View>
            </Core.View>
            {/* {choice === 'copy-link-btn' && <DownloadSectionCardMobileNotice />
            } */}
            <DownloadSectionCardMobileNotice />

            <Core.View className="pt-[8px] border-t border-outline-variant flex flex-wrap items-center justify-between gap-[8px] flex-row">
              <Core.T
                v="label-sm"
                tone="on-surface-variant"
                className="shrink min-w-0"
              >
                {'Diğer sürümler:'}
              </Core.T>
              <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
                <Core.Pressable
                  className="hover:underline shrink min-w-0"
                  onPress={() => download('TownshipMarket-Setup-v2.4.1.exe')}
                >
                  <Core.T
                    v="label-sm"
                    tone="primary"
                  >
                    {'Windows (.exe)'}
                  </Core.T>
                </Core.Pressable>
                <Core.T className="text-outline-variant shrink min-w-0">{'•'}</Core.T>
                <Core.Pressable
                  className="hover:underline shrink min-w-0"
                  onPress={() => download('TownshipMarket-v2.4.1.dmg')}
                >
                  <Core.T
                    v="label-sm"
                    tone="primary"
                  >
                    {'macOS (.dmg)'}
                  </Core.T>
                </Core.Pressable>
              </Core.View>
            </Core.View>
          </Core.View>
        </Core.View>
        <DownloadSectionPart3 />
      </Core.View>
      {/* <Common.Toast file={file} /> */}
    </Core.View>
  )
}
