'use client'

import { Core } from '@my/ui'
import { STEPS } from '../content'
import type { RefProps } from '../types'

const StepCard = ({
  n,
  icon,
  title,
  text,
}: { n: number; icon: string; title: string; text: string }) => (
  <Core.Card className="w-full md:flex-1 gap-3">
    <Core.XStack className="items-center justify-between">
      <Core.NumberBadge n={n} />
      <Core.Icon
        name={icon}
        size={18}
        color="on-surface-variant"
      />
    </Core.XStack>
    <Core.T v="title-md">{title}</Core.T>
    <Core.T className="text-on-surface-variant">{text}</Core.T>
  </Core.Card>
)

export const HowItWorks = ({ sectionRef }: RefProps) => (
  <Core.Section
    sectionRef={sectionRef}
    className="bg-surface-container-low"
  >
    <Core.Heading
      eyebrow="NASIL ÇALIŞIR?"
      title="Karmaşık işlemlerle uğraşmayın"
      subtitle="Size gösterdiğimiz adımları takip edin. Bilgisayar kullanma konusunda uzman olmanıza gerek yok."
    />
    <Core.YStack className="md:flex-row gap-4">
      {STEPS.map((step, i) => (
        <StepCard
          key={step.title}
          n={i + 1}
          {...step}
        />
      ))}
    </Core.YStack>
  </Core.Section>
)
