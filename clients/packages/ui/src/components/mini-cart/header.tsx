'use client'

import * as Core from '../core'
import { Image, Input } from 'tamagui'
import { HeaderActions } from './header-actions'
import { HeaderPart4 } from './header-part-4'

export function Header() {
  return (
    <Core.View className="bg-surface border-b-2 border-on-surface sticky top-0 z-30">
      {/* Top Header */}
      <Core.View className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4 w-full flex-row">
        {/* Logo */}
        <Core.Pressable className="flex items-center gap-2 shrink-0 flex-row">
          <Image
            src="/icons/c04eb410-c775-50c0-807a-ed941619a48a.png"
            alt="Township Market"
            className="w-9 h-9 object-contain shrink-0"
          />
          <Core.T
            v="title-lg"
            tone="on-surface"
            className="shrink-0"
          >
            {'Township Market'}
          </Core.T>
        </Core.Pressable>

        {/* Search */}
        <Core.View className="flex-1 min-w-0 max-w-md hidden md:block">
          <Core.View className="relative flex-row items-center">
            <Core.View className="absolute left-3 z-10 pointer-events-none">
              <Core.Icon
                name="search"
                size={20}
                color="on-surface-variant"
              />
            </Core.View>

            <Input
              placeholder="T-Cash, Altın veya İtem ara..."
              placeholderTextColor="$color10"
              className="w-full rounded-full bg-surface-container-low border border-outline-variant"
              paddingLeft={44}
              paddingRight={16}
              paddingVertical={4}
              borderRadius={100}
            />
          </Core.View>
        </Core.View>

        {/* Right Actions */}
        <HeaderActions />
      </Core.View>

      {/* Navigation */}
      <HeaderPart4 />
    </Core.View>
  )
}
