'use client'

import * as Core from '../../core'
import { Section2Part1 } from './section-2-part-1'
import { Section2Part2 } from './section-2-part-2'

export function Section2() {
  return (
    <Core.View className="bg-surface border-2 border-primary rounded p-[24px] flex flex-col gap-[16px]">
      <Section2Part1 />
      <Section2Part2 />
    </Core.View>
  )
}
