'use client'

import { useState } from 'react'
import { Core } from '@my/ui'
import { FAQS } from '../content'
import type { RefProps } from '../types'

type FaqItemProps = {
  question: string
  answer: string
  open: boolean
  last: boolean
  onPress: () => void
}

const FaqItem = ({ question, answer, open, onPress, last }: FaqItemProps) => (
  <Core.YStack className={last ? '' : 'border-b border-outline-variant'}>
    <Core.Pressable
      className="flex-row items-center justify-between gap-3 px-5 py-4"
      onPress={onPress}
      aria-expanded={open}
    >
      <Core.T
        v="title-md"
        className="flex-1"
      >
        {question}
      </Core.T>
      <Core.Icon
        name={open ? 'remove' : 'add'}
        color="on-surface-variant"
      />
    </Core.Pressable>
    {open && <Core.T className="px-5 pb-4 text-on-surface-variant">{answer}</Core.T>}
  </Core.YStack>
)

export const Faq = ({ sectionRef }: RefProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  return (
    <Core.Section
      sectionRef={sectionRef}
      gap="gap-4"
      className="bg-surface-container-low"
    >
      <Core.Heading
        eyebrow="YARDIM"
        title="Sıkça sorulan sorular"
        subtitle="Aklınıza takılan soruların cevaplarını burada bulabilirsiniz."
      />
      <Core.Card className="p-0 w-full max-w-[848px] self-center">
        {FAQS.map(([q, a], i) => (
          <FaqItem
            key={q}
            question={q}
            answer={a}
            open={openIndex === i}
            last={i === FAQS.length - 1}
            onPress={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </Core.Card>
    </Core.Section>
  )
}
