import { Core } from '@my/ui'
import type React from 'react'
import { Share, Platform } from 'react-native'
import { useTranslation } from 'react-i18next'
import { Button, XStack, Text } from 'tamagui'

interface LeShareButtonProps {
  title?: string
  url?: string
  message?: string
  color?: string
}

export const LeShareButton: React.FC<LeShareButtonProps> = ({
  title,
  url,
  message,
  color = '$color12',
}) => {
  const { t } = useTranslation()
  const resolvedTitle = title ?? t('form.shareTitle')

  const onPress = async () => {
    const shareData = {
      title: resolvedTitle,
      text: message,
      url: url,
    }

    try {
      if (Platform.OS === 'web') {
        if (navigator.share) {
          await navigator.share(shareData)
        } else {
          // fallback
          if (url) {
            await navigator.clipboard.writeText(url)
          }
        }
      } else {
        await Share.share({
          message: message ? `${message} ${url || ''}` : url || '',
          title: resolvedTitle,
        })
      }
    } catch (error) {
      console.log('Share error:', error)
    }
  }

  return (
    <Core.Icon
      name="share"
      color={color}
      size={18}
      onPress={onPress}
    />
  )
}
