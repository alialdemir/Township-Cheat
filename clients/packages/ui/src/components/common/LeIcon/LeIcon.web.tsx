'use client'

import React, { useMemo } from 'react'
import { ReactSVG } from 'react-svg'
import { getTokenValue, useTheme, Token } from 'tamagui'

export interface LeIconProps {
  src: string
  width?: number
  height?: number
  size?: number | string | Token
  color?: string
  stroke?: string
  style?: React.CSSProperties
  onPress?: () => void
  /** Accessible name for meaningful icons. Without it the icon is decorative. */
  label?: string
}

export const LeIcon = ({
  src,
  width,
  height,
  size,
  color,
  stroke,
  style,
  onPress,
  label,
}: LeIconProps) => {
  const theme = useTheme()

  const resolvedColor = useMemo(() => {
    if (!color) return undefined
    return theme[color]?.get() ?? color
  }, [color, theme])

  const resolvedStroke = useMemo(() => {
    if (!stroke) return undefined
    return theme[stroke]?.get() ?? stroke
  }, [stroke, theme])

  const resolvedSize = useMemo(() => {
    if (size && typeof size === 'string' && size.startsWith('$')) {
      return getTokenValue(size as Token, 'size')
    }
    return size
  }, [size])

  const iconElement = useMemo(() => {
    if (!src) return null

    const finalWidth = resolvedSize ?? width
    const finalHeight = resolvedSize ?? height

    return (
      <ReactSVG
        src={`/assets/icons/${src}.svg`}
        title={label}
        style={style}
        beforeInjection={(svg) => {
          // react-svg always injects role="img". A decorative icon must not be exposed to
          // assistive tech as an unnamed image, so drop the role and hide it instead.
          if (!label) {
            svg.setAttribute('aria-hidden', 'true')
            svg.removeAttribute('role')
          }

          svg.querySelectorAll('*').forEach((el) => {
            if (resolvedColor && el.hasAttribute('fill') && el.getAttribute('fill') !== 'none') {
              el.setAttribute('fill', resolvedColor)
            }
            if (
              resolvedColor &&
              el.hasAttribute('stroke') &&
              el.getAttribute('stroke') !== 'none'
            ) {
              el.setAttribute('stroke', resolvedColor)
            }
            if (
              resolvedStroke &&
              el.hasAttribute('stroke') &&
              el.getAttribute('stroke') !== 'none'
            ) {
              el.setAttribute('stroke', resolvedStroke)
            }
          })

          if (finalWidth) svg.setAttribute('width', finalWidth.toString())
          if (finalHeight) svg.setAttribute('height', finalHeight.toString())
        }}
      />
    )
  }, [src, style, resolvedColor, resolvedStroke, resolvedSize, width, height, label])

  if (!iconElement) return null

  if (onPress) {
    return (
      <div
        onClick={onPress}
        style={{ display: 'inline-flex', cursor: 'pointer' }}
      >
        {iconElement}
      </div>
    )
  }

  return iconElement
}
