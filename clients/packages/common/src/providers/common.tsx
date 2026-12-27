'use client'

import { QueryProviders } from '@my/query'
import {
  LeProviderContext,
  LeServiceContext,
  composeProviders,
  type Provider,
  useToastBridge,
} from '@my/core'
import { ToastProvider, ToastViewport } from '@tamagui/toast'
import { useMemo } from 'react'
import { HttpClient } from '../utils/http-adapter'
import ServiceContainer, { getServiceContainer } from '../utils/service-container'
import { LanguageProvider } from './language'
import { TokenProvider } from './token'

const ToastBridgeInit = () => {
  useToastBridge()
  return null
}

export const LeCommonProviders = ({
  children,
  providerContainer,
  providers,
}: {
  children: React.ReactNode
  providerContainer: Provider
  providers?: Array<[React.ComponentType<any>, Record<string, unknown>?]>
}) => {
  const { storeProvider } = providerContainer

  const serviceContainer = useMemo(() => {
    const languageProvider = new LanguageProvider(storeProvider)
    const tokenProvider = new TokenProvider(storeProvider)
    const httpClient = new HttpClient(tokenProvider, languageProvider)

    return getServiceContainer(httpClient, tokenProvider)
  }, [storeProvider])

  const Providers = useMemo(
    () =>
      composeProviders(
        [QueryProviders, {}],
        [LeProviderContext.Provider, { value: providerContainer }],
        [LeServiceContext.Provider, { value: serviceContainer }],
        ...(providers ?? [])
      ),
    [providerContainer, serviceContainer, providers]
  )

  return (
    <ToastProvider duration={4000}>
      <Providers>
        {children}
        <ToastBridgeInit />
      </Providers>
      <ToastViewport flexDirection="column-reverse" top={16} right={16} left={16} />
    </ToastProvider>
  )
}

export { ServiceContainer }
