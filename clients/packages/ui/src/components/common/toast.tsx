'use client'

import { Core } from '@my/ui'

export const Toast = ({ file }: { file: string | null }) => (
  // biome-ignore lint/a11y/useSemanticElements: Tamagui View renders as a div; role provides live-region semantics
  <Core.XStack
    role="status"
    className="items-center gap-[10px] rounded-full bg-inverse-surface border border-outline-variant px-5 py-3"
    style={{ position: 'fixed', right: 24, bottom: 24, zIndex: 50, maxWidth: '90vw' }}
  >
    <Core.Icon
      name="downloading"
      color="secondary-container"
    />
    <Core.T
      v="label-md"
      tone="inverse-on-surface"
      className="shrink"
    >
      {file} indiriliyor...
    </Core.T>
  </Core.XStack>
)
