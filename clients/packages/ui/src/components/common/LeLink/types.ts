import type { ReactNode } from 'react'

export interface LeLinkProps {
  href: string
  children: ReactNode
  className?: string
  onPress?: () => void
}

export declare const LeLink: React.FC<LeLinkProps>
