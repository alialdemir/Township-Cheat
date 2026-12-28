import { memo } from 'react'
import { Image, type ImageProps } from 'tamagui'

type BrandLogoProps = Omit<ImageProps, 'src' | 'source'> & {
  size?: number
}

export const BrandLogo = memo(({ size = 32, alt = 'LangueEdu', ...props }: BrandLogoProps) => (
  <Image
    src={require('../../../assets/langueedu-logo.png')}
    alt={alt}
    width={size}
    height={size}
    borderRadius={size * 0.22}
    {...props}
  />
))
