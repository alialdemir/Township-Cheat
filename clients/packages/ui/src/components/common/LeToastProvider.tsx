
import { Toast, toast } from 'tamagui/toast'
import { Button, XStack, YStack } from 'tamagui'
import { useTranslation } from 'react-i18next'

// Type → renk eşleştirmesi
const TYPE_COLORS: Record<string, string> = {
  success: '$green9',
  error: '$red9',
  warning: '$yellow9',
  info: '$blue9',
}

type ToastType = 'success' | 'error' | 'warning' | 'info'

// V3 toast oluşturma yardımcı fonksiyonu
export const showToast = (
  title: string,
  message?: string,
  type: ToastType = 'info',
  duration = 4000,
) => {
  return toast(title, {
    description: message,
    duration,
    type,
  } as any)
}

// Özel Toast görünümü
const renderToast = ({ toast: currentToast, index }: any) => {
  const type = currentToast.type ?? 'info'
  const accentColor = TYPE_COLORS[type] ?? TYPE_COLORS.info

  return (
    <Toast.Item
      key={currentToast.id}
      toast={currentToast}
      index={index}
    >
      {({ toast: item, handleClose }: any) => (
        <XStack
          gap="$5"
          alignItems="center"
          justifyContent="space-between"
          backgroundColor="$color2"
          borderLeftWidth={4}
          borderLeftColor={accentColor as any}
          borderRadius="$4"
          padding="$3"
          marginHorizontal="$4"
          minWidth="100%"
          boxShadow="0px 2px 4px rgba(0,0,0,0.12), 0px 8px 24px rgba(0,0,0,0.08)"
        >
          <YStack flex={1} gap="$0.5">
            <Toast.Title fontWeight="700" fontSize="$3">
              {item.title}
            </Toast.Title>

            {!!item.description && (
              <Toast.Description
                fontSize="$2"
                color="$color10"
              >
                {item.description}
              </Toast.Description>
            )}
          </YStack>

          <Button
            size="$2"
            chromeless
            onPress={handleClose}
          >
            ✕
          </Button>
        </XStack>
      )}
    </Toast.Item>
  )
}

// Toast Provider
export const LeToastProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  return (
    <Toast>
      {children}

      <Toast.Viewport>
        <Toast.List renderItem={renderToast} />
      </Toast.Viewport>
    </Toast>
  )
}
