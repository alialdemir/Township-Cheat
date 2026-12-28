import { useState } from 'react'
import { Image as TamaguiImage } from 'tamagui'

interface LeImageProps {
  src?: string | null
  width?: number | string
  height?: number | string
  borderRadius?: number
  style?: any
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'center'
  onError?: () => void
  onLoad?: () => void
}

const prefetched = new Set<string>()

export function prefetchImage(url?: string | null) {
  if (!url || prefetched.has(url) || typeof window === 'undefined') return
  prefetched.add(url)
  const img = new window.Image()
  img.onerror = () => {
    prefetched.delete(url)
  }
  img.src = url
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
    <TamaguiImage
      src={src}
      width={width as any}
      height={height as any}
      borderRadius={borderRadius as any}
      resizeMode={resizeMode as any}
      onError={() => {
        setFailed(true)
        onError?.()
      }}
      onLoad={onLoad as any}
      style={style}
    />
  )
}
