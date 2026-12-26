'use client'

import { QueryProviders } from '@my/query'
import {
  LeProviderContext,
  LeServiceContext,
  composeProviders,
  type Provider,
  useToastBridge,
} from '@my/core'
import { Toast } from '@tamagui/toast'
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

  /**
   * `composeProviders` builds a component, so calling it during render handed React a new
   * component type every time and it tore the whole tree down and remounted it.
   */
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
    <Providers>
      {children}
      <ToastBridgeInit />
      <Toast position="top-right" duration={4000} />
    </Providers>
  )
}

export { ServiceContainer }
