'use client'

import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import {
  Animated,
  BackHandler,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ScrollView, XStack, YStack, useTheme } from 'tamagui'
import { useTranslation } from 'react-i18next'
import { LeButton } from './LeButton'
import { Core } from '@my/ui'

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
interface LeAlertDialogButtonProps {
  text: string
  onPress?: () => void | boolean | Promise<void | boolean>
  icon?: string
}

export interface LeAlertDialogProps {
  trigger?: React.ReactNode
  autoShow?: boolean
  content: React.ReactNode
  cancelButton?: LeAlertDialogButtonProps
  actionButton?: LeAlertDialogButtonProps
  onOpenChange?: (open: boolean) => void
  closeOnOverlayPress?: boolean
  fullscreen?: boolean
  hideClose?: boolean
  hasBorder?: boolean
  /**
   * Replaces the default Android-back / modal request close behaviour. Use it
   * for screens that must intercept the back action (e.g. confirm leaving a duel).
   */
  onRequestClose?: () => void
}

/* ─────────────────────────────────────────────
   Web CSS injection (once)
───────────────────────────────────────────── */
let _webStyleInjected = false
const injectWebStyle = () => {
  if (Platform.OS !== 'web' || _webStyleInjected || typeof document === 'undefined') return
  _webStyleInjected = true
  const el = document.createElement('style')
  el.textContent = `
    @keyframes leDialogIn {
      from { opacity:0; transform: scale(0.95) translateY(-10px); }
      to   { opacity:1; transform: scale(1)    translateY(0); }
    }
    @keyframes leFadeIn { from { opacity:0; } to { opacity:1; } }
    [data-le-content] { animation: leDialogIn 160ms ease-out both; }
    [data-le-overlay] { animation: leFadeIn   120ms ease-out both; }
  `
  document.head.appendChild(el)
}

/* ─────────────────────────────────────────────
   Header
───────────────────────────────────────────── */
const LeAlertDialogHeader = memo(({ onClose }: { onClose: () => void }) => (
  <XStack
    alignItems="flex-start"
    justifyContent="flex-end"
    pt="$2"
    pr="$2"
  >
    <XStack
      width={32}
      height={32}
      borderRadius="$10"
      backgroundColor="$color3"
      alignItems="center"
      justifyContent="center"
      onPress={onClose}
      cursor="pointer"
      pressStyle={{ opacity: 0.7 }}
      accessible
    >
      <Core.Icon
        name="close"
        size={22}
        color="$color8"
      />
    </XStack>
  </XStack>
))
LeAlertDialogHeader.displayName = 'LeAlertDialogHeader'

/* ─────────────────────────────────────────────
   Main LeAlertDialog
───────────────────────────────────────────── */
export const LeAlertDialog = ({
  trigger,
  autoShow = false,
  content,
  cancelButton,
  actionButton,
  onOpenChange,
  closeOnOverlayPress = true,
  fullscreen = false,
  hideClose = false,
  hasBorder = true,
  onRequestClose,
}: LeAlertDialogProps) => {
  const [open, setOpen] = useState(false)
  const theme = useTheme()
  const { t } = useTranslation()
  const insets = useSafeAreaInsets()

  // Native animasyon değeri — Modal onShow'da spring ile 0→1
  const anim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    injectWebStyle()
  }, [])
  useEffect(() => {
    setOpen(autoShow)
  }, [autoShow])

  // Android geri tuşu
  useEffect(() => {
    if (Platform.OS !== 'android' || !open) return
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (onRequestClose) {
        onRequestClose()
      } else {
        handleOpenChange(false)
      }
      return true
    })
    return () => sub.remove()
  }, [open, onRequestClose])

  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (!next && Platform.OS !== 'web') {
        Animated.timing(anim, { toValue: 0, duration: 150, useNativeDriver: true }).start(() => {
          setOpen(false)
          onOpenChange?.(false)
        })
      } else {
        setOpen(next)
        onOpenChange?.(next)
      }
    },
    [onOpenChange]
  )

  const handleModalShow = () => {
    if (Platform.OS === 'web') return
    anim.setValue(0)
    Animated.spring(anim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 100,
      friction: 12,
    }).start()
  }

  const { width: screenW, height: screenH } = useWindowDimensions()

  // Native animasyon stili (Animated.View için ham stil objesi)
  const nativeAnimStyle =
    Platform.OS !== 'web'
      ? {
        opacity: anim,
        transform: [
          { scale: anim.interpolate({ inputRange: [0, 1], outputRange: [0.93, 1] }) },
          { translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [-14, 0] }) },
        ],
      }
      : {}

  // Tamagui theme'den overlay rengi
  const overlayColor = 'rgba(0,0,0,0.5)'

  return (
    <>
      {/* ── Trigger: onPress doğrudan cloneElement ile inject edilir ── */}
      {trigger && React.isValidElement(trigger)
        ? React.cloneElement(trigger as React.ReactElement<any>, {
          onPress: () => handleOpenChange(true),
        })
        : trigger}

      {/* ── Modal: AlertDialog/Portal YOK, saf RN Modal ── */}
      <Modal
        visible={open}
        transparent
        animationType="none"
        statusBarTranslucent
        onShow={handleModalShow}
        onRequestClose={onRequestClose ?? (() => handleOpenChange(false))}
        accessibilityViewIsModal
      >
        {/*
          Tek kök YStack: absoluteFill.
          1) Overlay Pressable (en altta)
          2) Centered YStack — card + footer (overlay'in üstünde)
        */}
        <YStack
          position="absolute"
          top={0}
          left={0}
          right={0}
          bottom={0}
        >
          {/* Overlay */}
          {!fullscreen && (
            <Pressable
              style={StyleSheet.absoluteFill}
              // @ts-expect-error web data attr
              {...(Platform.OS === 'web' ? { 'data-le-overlay': '' } : {})}
              onPress={() => {
                if (closeOnOverlayPress) handleOpenChange(false)
              }}
              accessibilityLabel={t('form.closeDialog')}
            >
              <YStack
                position="absolute"
                top={0}
                left={0}
                right={0}
                bottom={0}
                backgroundColor={overlayColor}
              />
            </Pressable>
          )}

          {/* Centered content */}
          <YStack
            flex={1}
            alignItems={fullscreen ? 'stretch' : 'center'}
            justifyContent={fullscreen ? 'flex-start' : 'center'}
          >
            {/* Animated wrapper — native spring, web CSS */}
            <Animated.View
              // @ts-expect-error web data attr
              {...(Platform.OS === 'web' ? { 'data-le-content': '' } : {})}
              style={[
                {
                  width: fullscreen ? '100%' : '90%',
                  maxWidth: fullscreen ? undefined : 400,
                  ...(fullscreen ? { flex: 1 } : {}),
                },
                nativeAnimStyle,
              ]}
            >
              {/* Card */}
              <YStack
                borderRadius={fullscreen ? 0 : '$4'}
                borderWidth={hasBorder ? '$0.5' : 0}
                borderColor="$borderColor"
                backgroundColor="$background"
                {...(fullscreen ? { flex: 1 } : {})}
                overflow="hidden"
                width={fullscreen ? '100%' : undefined}
                z={20}
              >
                {!hideClose && <LeAlertDialogHeader onClose={() => handleOpenChange(false)} />}
                <ScrollView
                  style={{ flex: 1 }}
                  contentContainerStyle={{ flexGrow: 1 }}
                  showsVerticalScrollIndicator={false}
                  bounces={false}
                >
                  {content}
                </ScrollView>

                {(cancelButton || actionButton) && (
                  <YStack
                    px="$4"
                    pt="$3"
                    pb={'$4'}
                    gap="$3"
                  >
                    {actionButton && (
                      <LeButton
                        text={actionButton.text}
                        leftIcon={actionButton.icon}
                        variant="primary"
                        size="md"
                        onPress={async () => {
                          if (!actionButton.onPress) {
                            handleOpenChange(false)
                            return
                          }
                          const result = await actionButton.onPress()
                          if (result !== false) handleOpenChange(false)
                        }}
                      />
                    )}

                    {cancelButton && (
                      <LeButton
                        text={cancelButton.text}
                        leftIcon={cancelButton.icon}
                        variant="ghost"
                        size="md"
                        onPress={() => {
                          cancelButton.onPress?.()
                          handleOpenChange(false)
                        }}
                      />
                    )}
                  </YStack>
                )}
              </YStack>
            </Animated.View>
          </YStack>
        </YStack>
      </Modal>
    </>
  )
}
