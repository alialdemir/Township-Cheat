import { useMemo } from 'react'
import IconRegistry from './iconRegistry.native'
import { Pressable } from 'react-native'
import { useTheme } from 'tamagui'

interface LeIconProps {
  src: string
  width?: number
  height?: number
  size?: number
  color?: string
  onPress?: () => void
  label?: string
}

export const LeIcon = ({
  src,
  width = 32,
  height = 32,
  size,
  color,
  onPress,
  label,
}: LeIconProps) => {
  const theme = useTheme()

  const SvgIcon = useMemo(() => {
    return IconRegistry.get(src)
  }, [src])

  const resolvedColor = useMemo(() => {
    if (!color) return undefined
    return theme[color]?.get() ?? color
  }, [color, theme])

  const finalSize = useMemo(() => {
    if (size) {
      return { width: size, height: size }
    }
    return { width, height }
  }, [size, width, height])

  const iconElement = useMemo(() => {
    if (!SvgIcon) return null

    return (
      <SvgIcon
        width={finalSize.width}
        height={finalSize.height}
        color={resolvedColor}
        accessibilityLabel={label}
        style={{
          borderWidth: 0,
          borderRadius: 0,
          backgroundColor: 'transparent',
          overflow: 'hidden',
        }}
      />
    )
  }, [SvgIcon, finalSize, resolvedColor, label])

  if (!SvgIcon) {
    console.warn('Icon not found:', src)
    return null
  }

  if (!iconElement) return null

  if (onPress) {
    return (
      <Pressable
        style={{
          borderWidth: 0,
          borderRadius: 0,
          backgroundColor: 'transparent',
          overflow: 'hidden',
        }}
        android_ripple={null}
        onPress={onPress}
      >
        {iconElement}
      </Pressable>
    )
  }

  return iconElement
}
