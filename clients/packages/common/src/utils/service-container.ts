'use client'

import { ServiceBase, type HttpClientProvider, type IContainerService, type ITokenProvider } from '@my/core'

export default class ServiceContainer implements IContainerService {
  httpClient: HttpClientProvider

  constructor(
    httpClientProvider: HttpClientProvider,
    tokenProvider: ITokenProvider
  ) {
    this.httpClient = new ServiceBase(httpClientProvider, tokenProvider)
  }
}

let instance: ServiceContainer | null = null

export function getServiceContainer(
  httpClientProvider: HttpClientProvider,
  tokenProvider: ITokenProvider
): ServiceContainer {
  if (!instance) instance = new ServiceContainer(httpClientProvider, tokenProvider)
  return instance
}
