import type { ReactNode } from 'react'

export interface LeLinkProps {
  href: string
  children: ReactNode
  className?: string
  onPress?: () => void
}

// @ts-ignore – resolved at runtime by bundler (platform-specific .web/.native files)
const LeLinkModule: { LeLink: React.FC<LeLinkProps> } = require('./LeLink')

export const LeLink = LeLinkModule.LeLink
