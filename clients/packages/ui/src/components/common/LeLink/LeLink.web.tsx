// LeLink.web.tsx
import type { ReactNode } from 'react'
import { Link as SolitoLink } from 'solito/link'
import { View, Pressable } from 'react-native'

interface LeLinkProps {
  href: string
  children: ReactNode
  className?: string
  onPress?: () => void
}

export const LeLink = ({ href, children, className, onPress }: LeLinkProps) => {
  const anchor = (
    <SolitoLink
      href={href}
      className={className}
    >
      {children}
    </SolitoLink>
  )

  // Without a custom onPress the plain anchor must stay directly clickable: a
  // react-native-web Pressable around it claims the touch responder and can
  // swallow the tap (broken navigation in the browser on touch devices).
  if (onPress) {
    return <Pressable onPress={onPress}>{anchor}</Pressable>
  }

  return <View>{anchor}</View>
}
