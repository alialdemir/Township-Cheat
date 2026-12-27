'use client'

// v3: native-only setup helpers removed for the web-only Next provider.
// (these packages/entrypoints are not present in this repo's installed v3 set)
import '@tamagui/core/reset.css'
import '@tamagui/font-inter/css/400.css'
import '@tamagui/font-inter/css/700.css'

import type { ReactNode } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { NextThemeProvider, useRootTheme } from '@tamagui/next-theme'
import { CartProvider, config } from '@my/ui'
import type { Provider as LeProvider } from '@my/core'
import { Provider } from 'app/provider'
import type { Provider as LeProvider } from '@my/core'
import { StyleSheet } from 'react-native'

export const NextTamaguiProvider = ({
  providerContainer,
  children,
}: {
  providerContainer: LeProvider
  children: ReactNode
}) => {
  const [theme, setTheme] = useRootTheme()

  useServerInsertedHTML(() => {
    // @ts-ignore
    const rnwStyle = StyleSheet.getSheet()
    return (
      <>
        <link
          rel="stylesheet"
          href="/tamagui.css"
        />
        <style
          dangerouslySetInnerHTML={{ __html: rnwStyle.textContent }}
          id={rnwStyle.id}
        />
        <style
          dangerouslySetInnerHTML={{
            // the first time this runs you'll get the full CSS including all themes
            // after that, it will only return CSS generated since the last call
            __html: config.getNewCSS(),
          }}
        />

        <style
          dangerouslySetInnerHTML={{
            __html: config.getCSS({
              exclude: process.env.NODE_ENV === 'production' ? 'design-system' : null,
            }),
          }}
        />

        <script
          dangerouslySetInnerHTML={{
            // avoid flash of animated things on enter:
            __html: `document.documentElement.classList.add('t_unmounted')`,
          }}
        />
      </>
    )
  })

  return (
    <NextThemeProvider
      skipNextHead
      defaultTheme="light"
      onChangeTheme={(next) => {
        setTheme(next as any)
      }}
    >
      <Provider
        providerContainer={providerContainer}
        defaultTheme={theme || 'light'}
      >
        <CartProvider>{children}</CartProvider>
      </Provider>
    </NextThemeProvider>
  )
}
