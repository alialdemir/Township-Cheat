'use client'

import { useRef, type RefObject } from 'react'
import type { SectionKey } from './types'

export function useLandingSections() {
  const refs: Record<SectionKey, RefObject<any>> = {
    how: useRef(null),
    connect: useRef(null),
    download: useRef(null),
    security: useRef(null),
    faq: useRef(null),
  }

  const goTo = (key: SectionKey) => {
    const top = refs[key].current?.getBoundingClientRect().top
    if (top !== undefined) window.scrollBy({ top: top - 68, behavior: 'smooth' })
  }

  return { refs, goTo }
}
