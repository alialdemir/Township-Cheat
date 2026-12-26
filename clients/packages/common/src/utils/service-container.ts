'use client'

import { ServiceBase, type HttpClientProvider, type IContainerService, type ITokenProvider } from '@repo/core'

export default class ServiceContainer implements IContainerService {
  httpClient: HttpClientProvider
  private serviceBase: ServiceBase

  constructor(httpClientProvider: HttpClientProvider, tokenProvider: ITokenProvider) {
    this.httpClient = httpClientProvider
    // Add domain services here as the app grows.
    this.serviceBase = new ServiceBase(httpClientProvider, tokenProvider)
    void this.serviceBase
  }
}

let instance: ServiceContainer | null = null

export function getServiceContainer(
  httpClientProvider: HttpClientProvider,
  tokenProvider: ITokenProvider
): ServiceContainer {
  if (!instance) {
    instance = new ServiceContainer(httpClientProvider, tokenProvider)
  }
  return instance
}
