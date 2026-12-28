'use client'

import React from 'react'
import { FormProvider as RHFFormProvider, UseFormReturn } from 'react-hook-form'
import { YStack } from 'tamagui'
import { Platform } from 'react-native'

type Props = {
  children: React.ReactNode
  methods?: UseFormReturn<any>
  onSubmit?: (e?: any) => void
}

export const LeFormProvider = ({ children, onSubmit, methods }: Props) => {
  return (
    <RHFFormProvider {...(methods as any)}>
      {Platform.OS === 'web' ? (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            onSubmit?.()
          }}
          style={{ width: '100%' }}
        >
          <YStack
            width="100%"
            gap="$3"
          >
            {children}
          </YStack>
        </form>
      ) : (
        <YStack
          width="100%"
          gap="$3"
        >
          {children}
        </YStack>
      )}
    </RHFFormProvider>
  )
}
