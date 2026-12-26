'use client'

import { YStack, Text } from 'tamagui'
import { useToastContext } from '@repo/core'

const borderColors: Record<string, any> = {
  success: '$green8',
  error: '$red8',
  warning: '$yellow8',
  info: '$blue8',
}

export const LeToastViewport = () => {
  const { toasts, hide } = useToastContext()

  if (!toasts.length) return null

  return (
    <YStack
      position="absolute"
      t={16}
      r={16}
      l={16}
      gap={8}
      pointerEvents="box-none"
      items="flex-end"
      {...({ zIndex: 100000 } as any)}
    >
      {toasts.map((toast) => (
        <YStack
          key={toast.id}
          pointerEvents="auto"
          bg={"$background" as any}
          {...({
            borderWidth: 1,
            borderStyle: 'solid',
            borderColor: borderColors[toast.type] ?? '$borderColor',
            rounded: 8,
            p: 12,
            minW: 260,
            maxW: 420,
            elevation: 2,
            gap: 4,
          } as any)}
          pressStyle={{ opacity: 0.9 }}
          onPress={() => hide(toast.id)}
        >
          <Text fontWeight="700">{toast.title}</Text>
          {!!toast.message && toast.message !== toast.title && (
            <Text opacity={0.8} fontSize={13}>
              {toast.message}
            </Text>
          )}
        </YStack>
      ))}
    </YStack>
  )
}
