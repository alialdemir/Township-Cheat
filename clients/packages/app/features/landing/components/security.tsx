'use client'

import { Core } from '@my/ui'
import { SECURITY } from '../content'
import type { RefProps } from '../types'

const SecurityRow = ({
  icon,
  color,
  text,
}: { icon: string; color: Core.IconColor; text: string }) => (
  <Core.XStack className="items-center gap-3">
    <Core.Icon
      name={icon}
      color={color}
    />
    <Core.T className="flex-1">{text}</Core.T>
  </Core.XStack>
)

export const Security = ({ sectionRef }: RefProps) => (
  <Core.Section
    sectionRef={sectionRef}
    gap="gap-4"
    className="bg-surface"
  >
    <Core.Heading
      title="Güvenli ve anlaşılır bir deneyim"
      subtitle="Ne yapmanız gerektiğini her adımda açıkça gösteriyoruz."
    />
    <Core.Card className="bg-surface-container-low w-full max-w-[672px] self-center gap-3">
      {SECURITY.map((item) => (
        <SecurityRow
          key={item.text}
          {...item}
        />
      ))}
    </Core.Card>
  </Core.Section>
)
