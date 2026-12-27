'use client'

import * as Core from '../core'
import { HeroTownshipTCash } from './hero-township-t-cash'
import { HeroPart2 } from './hero-part-2'

export function Hero() {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[24px] grid grid-cols-1 lg:grid-cols-4 gap-[24px] items-center">
      <HeroTownshipTCash />
      <HeroPart2 />
    </Core.View>
  )
}
