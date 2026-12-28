import { useState } from 'react'
import { Image as RNImage, type ImageStyle, type StyleProp } from 'react-native'

interface LeImageProps {
  src?: string | null
  width?: number | string
  height?: number | string
  borderRadius?: number
  style?: StyleProp<ImageStyle>
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'center'
  onError?: () => void
  onLoad?: () => void
}

const prefetched = new Set<string>()

export function prefetchImage(url?: string | null) {
  if (!url || prefetched.has(url)) return
  prefetched.add(url)
  void RNImage.prefetch(url).catch(() => {
    prefetched.delete(url)
  })
}

export const LeImage = ({
  src,
  width,
  height,
  borderRadius,
  style,
  resizeMode = 'cover',
  onError,
  onLoad,
}: LeImageProps) => {
  const [failed, setFailed] = useState(false)

  if (!src || failed) return null

  return (
    <RNImage
      source={{ uri: src, cache: 'force-cache' }}
      resizeMode={resizeMode}
      onError={() => {
        setFailed(true)
        onError?.()
      }}
      onLoad={onLoad}
      style={[
        {
          width: width as any,
          height: height as any,
          borderRadius,
        },
        style,
      ]}
    />
  )
}
