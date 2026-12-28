'use client'

import * as Core from '../core'
import { useState } from 'react'
import { Image } from 'tamagui'
import { HeroTownshipIcinIhtiyaciniz } from './hero-township-icin-ihtiyaciniz'

export function Hero({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }


  return (
    <Core.View className="max-w-7xl mx-auto px-[24px] py-[32px] grid grid-cols-1 lg:grid-cols-12 gap-[32px] items-center w-full">
      <HeroTownshipIcinIhtiyaciniz goTo={goTo} />
      <Core.View className="lg:col-span-6 shrink min-w-0">
        <Core.View className="rounded bg-surface-container-low border border-outline-variant p-[12px]">
          <Core.View className="rounded-sm overflow-hidden aspect-[16/10] bg-inverse-surface relative flex flex-col justify-between" id="intro-video-player">
            <Image src="/icons/21e8ea67-f64f-5a3e-a461-0005b533c4c4.jpg" alt="Township Market Desktop App Tanıtım Videosu" className="absolute inset-[0px] w-full h-full object-cover opacity-50" />
            <Core.View className="relative z-10 p-[12px] flex items-center justify-between gap-[8px] flex-row">
              <Core.View className="flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-inverse-surface/90 text-inverse-on-surface flex-row shrink min-w-0">
                <Core.Icon name="videocam" size={20} color="primary" />
                <Core.T v="label-sm" style={{ color: "on-primary" }}>{'Tanıtım Videosu'}</Core.T>
              </Core.View>
              <Core.T v="mono" className="px-[10px] py-[4px] rounded-full bg-inverse-surface/90 text-inverse-on-surface shrink min-w-0 tabular-nums">{'01:45'}</Core.T>
            </Core.View>
            <Core.View className="relative z-10 flex flex-col items-center justify-center gap-[10px] px-[16px]">
              <Core.Pressable className={choice === 'hero-video-play-btn' ? 'w-16 h-16 rounded-full bg-primary flex items-center justify-center hover:bg-primary-container transition-colors shadow-lg flex-row ring-2 ring-primary ring-offset-2' : 'w-16 h-16 rounded-full bg-primary flex items-center justify-center hover:bg-primary-container transition-colors shadow-lg flex-row'} aria-pressed={choice === 'hero-video-play-btn'} onPress={() => select('hero-video-play-btn', '')}>
                <Core.Icon name="play_arrow" size={20} color="on-primary" />
              </Core.Pressable>
              <Core.T v="label-sm" className="px-[12px] py-[4px] rounded-full bg-inverse-surface/85 text-inverse-on-surface">{'Tek tıkla kurulum ve köy senkronizasyonunu izleyin'}</Core.T>
            </Core.View>
            <Core.View className="relative z-10 bg-inverse-surface/95 px-[12px] py-[8px] flex items-center gap-[12px] flex-row">
              <Core.Pressable className={choice === 'hero-video-bar-btn' ? 'text-inverse-on-surface hover:text-primary transition-colors flex items-center flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2' : 'text-inverse-on-surface hover:text-primary transition-colors flex items-center flex-row shrink min-w-0'} aria-pressed={choice === 'hero-video-bar-btn'} onPress={() => select('hero-video-bar-btn', '')}>
                <Core.Icon name="play_arrow" size={20} color="on-primary" />
              </Core.Pressable>
              <Core.View className="flex-1 h-1.5 rounded-full bg-on-surface-variant/50 overflow-hidden">
                <Core.View className="w-1/4 h-full rounded-full bg-primary transition-all" id="hero-video-progress" />
              </Core.View>
              <Core.T v="mono" className="text-inverse-on-surface shrink min-w-0 tabular-nums">{'00:24 / 01:45'}</Core.T>
              <Core.View className="text-inverse-on-surface opacity-80"><Core.Icon name="volume_up" size={20} color="on-primary" /></Core.View>
              <Core.View className="text-inverse-on-surface opacity-80"><Core.Icon name="fullscreen" size={20} color="on-primary" /></Core.View>
            </Core.View>
          </Core.View>
          <Core.View className="pt-[12px] px-[4px] flex flex-wrap items-center justify-between gap-[8px] flex-row">
            <Core.T v="title-md" tone="on-surface" className="shrink min-w-0">{'Township Market Desktop v2.4.1 — Tanıtım'}</Core.T>
            <Core.T v="mono" tone="primary" className="shrink min-w-0 tabular-nums">{'Windows 10/11 • macOS 12+'}</Core.T>
          </Core.View>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
