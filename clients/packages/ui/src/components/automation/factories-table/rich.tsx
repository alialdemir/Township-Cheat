'use client'

import { Linking } from 'react-native'
import * as Core from '../../core'

export type RichValue = string | { t: string; bold?: boolean; href?: string }[]

export function Rich({ value }: { value: RichValue }) {
  if (typeof value === 'string') return value

  return value.map(({ t, bold, href }) => (
    <Core.T
      key={t}
      className={href ? 'text-primary font-semibold underline' : bold ? 'font-bold' : ''}
      onPress={href ? () => Linking.openURL(href) : undefined}
    >
      {t}
    </Core.T>
  ))
}
