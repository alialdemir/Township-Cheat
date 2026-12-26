'use client'

import { QueryProviders } from '@repo/query'
import { HttpClient } from '../utils/http-adapter'
import ServiceContainer, { getServiceContainer } from '../utils/service-container'
import { TokenProvider } from './token'
import { LanguageProvider } from './language'
import {
  LeProviderContext,
  LeServiceContext,
  composeProviders,
  type Provider,
} from '@repo/core'
import { useMemo } from 'react'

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
    const tokenProvider = new TokenProvider(storeProvider)
    const languageProvider = new LanguageProvider(storeProvider)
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

  return <Providers>{children}</Providers>
}

export { ServiceContainer }
