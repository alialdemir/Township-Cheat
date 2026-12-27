import {
  BASE_URL_API,
  CLIENT_ID,
  FRONTEND_VERSION,
  type HttpClientProvider,
  type ILanguageProvider,
  type ITokenProvider,
  type ResultOf,
  type TokenModel,
  notifySessionExpired,
  toastEmitter,
} from '@my/core'
import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'

const TOKEN_EXEMPT_PATHS = [
  '/Auth/login',
  '/Auth/register',
  '/Auth/refresh',
  '/Auth/forgot-password',
  '/Auth/reset-password',
]

export const isTokenExemptPath = (url: string): boolean => {
  const path = url.split('?')[0].replace(/\/+$/, '')
  return TOKEN_EXEMPT_PATHS.some((exemptPath) => path === exemptPath || path.endsWith(exemptPath))
}

export class HttpClient implements HttpClientProvider {
  private instance: AxiosInstance
  private cachedToken: string | null = null
  private isRefreshing = false
  private refreshPromise: Promise<TokenModel | null> | null = null

  constructor(
    private tokenProvider: ITokenProvider,
    private languageProvider: ILanguageProvider
  ) {
    this.instance = axios.create({ baseURL: BASE_URL_API })
    this.setupInterceptors()
  }

  private setupInterceptors() {
    this.instance.interceptors.request.use(async (request) => {
      if (FRONTEND_VERSION) request.headers['X-Frontend-Version'] = FRONTEND_VERSION
      if (request.headers?.['Content-Type']) {
        request.headers['Content-Type'] = 'application/json'
      }

      const token = await this.tokenProvider.getToken()
      if (token?.accessToken && this.isTokenExpired(token.accessToken)) {
        const newToken = await this.refreshTokens(token.refreshToken)
        this.cachedToken = newToken?.accessToken ?? null
      } else {
        this.cachedToken = token?.accessToken ?? null
      }

      if (this.cachedToken && !isTokenExemptPath(request.url ?? '')) {
        request.headers.Authorization = `Bearer ${this.cachedToken}`
      }

      const uiLanguage = await this.languageProvider.getUILanguage()
      request.headers['X-Client-Id'] = CLIENT_ID ?? ''
      request.headers['Accept-Language'] = uiLanguage ?? 'en'
      return request
    })

    this.instance.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config
        if (originalRequest?.url?.includes('/Auth/refresh')) {
          await this.tokenProvider.clear()
          this.cachedToken = null
          return Promise.reject(error)
        }

        if (error?.response?.status === 401 && !originalRequest?._retry) {
          originalRequest._retry = true
          try {
            const current = await this.tokenProvider.getToken()
            if (current?.refreshToken) {
              const newToken = await this.refreshTokens(current.refreshToken)
              if (newToken?.accessToken) {
                this.cachedToken = newToken.accessToken
                originalRequest.headers.Authorization = `Bearer ${newToken.accessToken}`
                return this.instance(originalRequest)
              }
            }
            await this.tokenProvider.clear()
            this.cachedToken = null
            notifySessionExpired()
          } catch (refreshError) {
            await this.tokenProvider.clear()
            this.cachedToken = null
            notifySessionExpired()
            return Promise.reject(refreshError)
          }
        }

        const payload = error?.response?.data
        const serverMessage = payload?.error?.message ?? payload?.message
        if (serverMessage) {
          toastEmitter.error(String(serverMessage))
        } else if (!error?.response) {
          toastEmitter.error('Network error')
        }
        return Promise.reject(error)
      }
    )
  }

  private isTokenExpired(token: string): boolean {
    try {
      const part = token.split('.')[1]
      if (!part) return true
      const payload = JSON.parse(atob(part))
      const now = Math.floor(Date.now() / 1000)
      return typeof payload.exp === 'number' ? payload.exp < now : true
    } catch {
      return true
    }
  }

  private async refreshTokens(refreshToken?: string): Promise<TokenModel | null> {
    if (!refreshToken) return null
    if (this.isRefreshing && this.refreshPromise) return this.refreshPromise
    this.isRefreshing = true
    this.refreshPromise = this.doRefreshTokens(refreshToken).finally(() => {
      this.isRefreshing = false
      this.refreshPromise = null
    })
    return this.refreshPromise
  }

  private async doRefreshTokens(refreshToken: string): Promise<TokenModel | null> {
    const { data } = await this.instance.post<ResultOf<TokenModel>>('/Auth/refresh', {
      refreshToken,
      clientId: CLIENT_ID ?? undefined,
    })
    if (!data?.isSuccess || !data.data?.accessToken) {
      await this.tokenProvider.clear()
      this.cachedToken = null
      return null
    }
    const token: TokenModel = {
      ...(await this.tokenProvider.getToken()),
      ...data.data,
      accessToken: data.data.accessToken,
      refreshToken: data.data.refreshToken ?? refreshToken,
    }
    await this.tokenProvider.setToken(token)
    this.cachedToken = token.accessToken
    return token
  }

  async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T | any> {
    const { data } = await this.instance.get<T>(url, config)
    return data
  }

  async post<T>(url: string, body?: any, config?: AxiosRequestConfig): Promise<T> {
    const { data } = await this.instance.post<T>(url, body, config)
    return data
  }

  async put<T>(url: string, body?: any, config?: AxiosRequestConfig): Promise<T> {
    const { data } = await this.instance.put<T>(url, body, config)
    return data
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const { data } = await this.instance.delete<T>(url, config)
    return data
  }
}
