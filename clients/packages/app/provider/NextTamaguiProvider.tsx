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
import { StyleSheet } from 'react-native'

// Module-level cache: getCSS() is expensive (full scan) so compute only once.
// getNewCSS() is incremental/cheap after first drain, so we call it each time
// but avoid injecting duplicate full CSS when we already have the cached base.
let cachedBaseCSS: string | null = null
let didInitialCSSInsert = false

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

    // Drain incremental CSS buffer (cheap when empty). On first render this
    // may contain the full generated CSS; we still cache getCSS() separately.
    const newCSS = config.getNewCSS()

    if (cachedBaseCSS === null) {
      cachedBaseCSS = config.getCSS({
        exclude: process.env.NODE_ENV === 'production' ? 'design-system' : null,
      })
    }

    // First insert: include base CSS. Subsequent inserts: only include any
    // newly generated CSS (rare, but keeps SSR correct for late-rendered styles).
    const cssToInject = !didInitialCSSInsert
      ? ((didInitialCSSInsert = true), cachedBaseCSS)
      : newCSS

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
        {cssToInject ? (
          <style
            dangerouslySetInnerHTML={{
              __html: cssToInject,
            }}
          />
        ) : null}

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
