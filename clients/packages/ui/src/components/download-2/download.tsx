'use client'

import * as Common from '../common'
import * as Core from '../core'
import { useRef, useState } from 'react'
import { DownloadSectionTownshipMarketDesktop } from './download-township-market-desktop'
import { DownloadSectionPart2 } from './download-part-2'
import { DownloadSectionPart3 } from './download-part-3'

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
      <Core.View className="max-w-7xl mx-auto px-[24px] py-[32px] flex flex-col gap-[24px] w-full" id="masaustu-indir">
        <Core.View className="bg-surface-container-low border-2 border-primary rounded p-[32px] grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-center">
          <DownloadSectionTownshipMarketDesktop />
          <DownloadSectionPart2 download={download} />
        </Core.View>
        <DownloadSectionPart3 />
      </Core.View>
      <Common.Toast file={file} />
    </Core.View>
  )
}
