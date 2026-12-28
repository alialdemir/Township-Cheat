import type { Ref } from 'react'

export type SectionKey = 'how' | 'connect' | 'download' | 'security' | 'township-wiki' | 'faq' | 'masaustu-indir'

export type RefProps = { sectionRef: Ref<any> }
export type GoToProps = { goTo: (key: SectionKey) => void }
export type SelectProps = { onSelect: (file: string) => void }
