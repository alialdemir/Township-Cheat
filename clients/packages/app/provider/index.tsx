import { useEffect } from 'react'
import { TamaguiProvider, type TamaguiProviderProps } from 'tamagui'
import { config } from '@my/config'
import { DEFAULT_THEME, type Provider as LeProvider } from '@my/core'
import { LeCommonProviders } from '@my/common'
import { I18nextProvider, i18n, initI18n } from '@my/ui'

let i18nInitialized = false

export function Provider({
  children,
  defaultTheme = DEFAULT_THEME,
  providerContainer,
  ...rest
}: Omit<TamaguiProviderProps, 'config' | 'defaultTheme'> & {
  defaultTheme?: string
  providerContainer: LeProvider
}) {
  if (!i18nInitialized) {
    initI18n()
    i18nInitialized = true
  }

  return (
    <TamaguiProvider
      config={config}
      defaultTheme={defaultTheme || DEFAULT_THEME}
      {...rest}
    >
      <I18nextProvider i18n={i18n}>
        <LeCommonProviders providerContainer={providerContainer}>
          {children}
        </LeCommonProviders>
      </I18nextProvider>
    </TamaguiProvider>
  )
}
