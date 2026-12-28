// LeLink.native.tsx
import { ReactNode } from 'react'
import { Link } from 'expo-router'

interface LeLinkProps {
  href: string
  children: ReactNode
  onPress?: () => void
}

export const LeLink = ({ href, children, onPress }: LeLinkProps) => {
  return (
    <Link
      href={href}
      onPress={onPress}
      asChild
    >
      {children}
    </Link>
  )
}
