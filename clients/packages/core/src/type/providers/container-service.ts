import type { HttpClientProvider } from './http'

/**
 * Single typed surface for dependency injected services.
 * Add domain services here as the app grows (see @my/common ServiceContainer).
 */
export interface IContainerService {
  httpClient: HttpClientProvider
}
