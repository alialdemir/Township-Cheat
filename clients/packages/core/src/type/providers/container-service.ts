import type { HttpClientProvider } from './http'

/**
 * App-specific services are registered here as the project grows.
 * Keep this as the single typed surface for DI.
 */
export interface IContainerService {
  httpClient: HttpClientProvider
}
