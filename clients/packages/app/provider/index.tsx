'use client'

import { config } from '@repo/config'
import { LeCommonProviders } from '@repo/common'
import { ToastStateProvider, type Provider as LeProvider } from '@repo/core'
import { I18nextProvider, LeToastViewport, i18n, initI18n } from '@repo/ui'
import { type ReactNode, useEffect } from 'react'
import { TamaguiProvider, type TamaguiProviderProps } from 'tamagui'

export function Provider({
  children,
  providerContainer,
  defaultTheme = 'light',
  ...rest
}: Omit<TamaguiProviderProps, 'config' | 'defaultTheme'> & {
  children: ReactNode
  providerContainer: LeProvider
  defaultTheme?: string
}) {
  initI18n()

  useEffect(() => {
    // placeholder for app-wide boot logic (e.g. hydrate language/theme from store)
  }, [])

  return (
    <TamaguiProvider config={config} defaultTheme={defaultTheme} {...rest}>
      <I18nextProvider i18n={i18n}>
        <ToastStateProvider>
          <LeCommonProviders providerContainer={providerContainer}>
            {children}
            <LeToastViewport />
          </LeCommonProviders>
        </ToastStateProvider>
      </I18nextProvider>
    </TamaguiProvider>
  )
}
