import React, { useEffect, useState } from 'react'
import { Image, Text, Spinner } from 'tamagui'

type GalleryItem = {
  name: string
  endpoint: string
}

type Props = {
  name: string
  width?: number | string
  height?: number
}

let imagesCache: GalleryItem[] | null = null
let fetchPromise: Promise<GalleryItem[]> | null = null

const getImages = async (): Promise<GalleryItem[]> => {
  if (imagesCache) return imagesCache

  if (!fetchPromise) {
    fetchPromise = fetch('http://localhost:3000/images.json')
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP Error: ${res.status}`)
        return res.json()
      })
      .then((data: GalleryItem[]) => {
        console.log('Gallery JSON loaded:', data.length, 'images')
        imagesCache = data
        return data
      })
      .catch((error) => {
        fetchPromise = null
        throw error
      })
  }

  return fetchPromise
}

const normalizeName = (value?: string) =>
  (value || '')
    .replace(/\.png.*$/i, '')
    .replace(/\.jpe?g.*$/i, '')
    .replace(/\.webp.*$/i, '')
    .trim()
    .toLowerCase()

const getImageSource = (endpoint: string) => {
  if (!endpoint) return ''

  if (/^data:image\//i.test(endpoint)) return endpoint

  return endpoint.split('/revision/')[0]
}

export default function GalleryImage({ name, width = '100%', height = 180 }: Props) {
  const [image, setImage] = useState<GalleryItem | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    setLoading(true)
    setError('')
    setImage(null)

    getImages()
      .then((images) => {
        const found = images.find(
          (item) => item?.name && item?.endpoint && normalizeName(item.name) === normalizeName(name)
        )

        console.log('Searching image:', name)
        console.log('Found image:', found)

        if (active) setImage(found || null)
      })
      .catch((err) => {
        console.error('Gallery fetch error:', err)
        if (active) setError(err.message || 'Fetch failed')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [name])

  if (loading) return <Spinner size="small" />

  if (error) {
    return <Text color="$red10">Fetch error: {error}</Text>
  }

  if (!image) {
    return <Text color="$red10">Image not found: {name}</Text>
  }

  const imageSource = getImageSource(image.endpoint)

  if (!imageSource) {
    return <Text color="$red10">Invalid image: {name}</Text>
  }

  return (
    <Image
      // source={{ uri: imageSource }}
      src={imageSource}
      width={width as any}
      height={height}
      accessibilityLabel={image.name}
    />
  )
}
