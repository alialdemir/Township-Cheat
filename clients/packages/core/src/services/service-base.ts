import type { HttpClientProvider, ITokenProvider, ResultOf } from '../type'
import { notifySessionExpired } from '../utils'

export type RefreshTokenFn = (refreshToken: string) => Promise<ResultOf<{ accessToken: string; refreshToken?: string; tokenType?: string; expiresIn?: number }> | null | undefined>

export class ServiceBase implements HttpClientProvider {
  private isRetrying = false

  constructor(
    private httpClient: HttpClientProvider,
    private tokenProvider: ITokenProvider,
    private refreshTokenRequest?: RefreshTokenFn
  ) {}

  async get<T = any>(url: string, config?: any): Promise<T | any> {
    return this.makeRequestWithRetry(() => this.httpClient.get<T>(url, config))
  }

  async post<T>(url: string, body?: any, config?: any): Promise<T> {
    return this.makeRequestWithRetry(() => this.httpClient.post<T>(url, body, config))
  }

  async put<T>(url: string, body?: any, config?: any): Promise<T> {
    if (!this.httpClient.put) throw new Error('PUT not implemented on HttpClient')
    return this.makeRequestWithRetry(() => this.httpClient.put!<T>(url, body, config))
  }

  async delete<T>(url: string, config?: any): Promise<T> {
    if (!this.httpClient.delete) throw new Error('DELETE not implemented on HttpClient')
    return this.makeRequestWithRetry(() => this.httpClient.delete!<T>(url, config))
  }

  private async makeRequestWithRetry<T>(request: () => Promise<T>): Promise<T> {
    try {
      const response = await request()
      return response
    } catch (error: any) {
      if (error?.code === 'ERR_CANCELED' || error?.name === 'CanceledError') {
        return Promise.resolve(error)
      }

      if (error?.response?.status === 401 && !this.isRetrying) {
        this.isRetrying = true
        try {
          const refreshed = await this.refreshToken()
          if (!refreshed) {
            notifySessionExpired()
            throw error
          }
          return await request()
        } finally {
          this.isRetrying = false
        }
      }

      throw error
    }
  }

  async refreshToken(): Promise<boolean> {
    const currentToken = await this.tokenProvider.getToken()
    if (!currentToken?.accessToken || !currentToken.refreshToken) {
      return false
    }
    if (!this.refreshTokenRequest) return false

    const result = await this.refreshTokenRequest(currentToken.refreshToken)
    const token = result?.data
    if (!token?.accessToken) return false

    await this.tokenProvider.setToken({
      ...currentToken,
      ...token,
      accessToken: token.accessToken,
      refreshToken: token.refreshToken ?? currentToken.refreshToken,
    })
    return true
  }
}
