import type { HttpClientProvider } from './http'

/**
 * Single typed surface for dependency injected services.
 * Extend this as domain services are added.
 */
export interface IContainerService {
  httpClient: HttpClientProvider
}
