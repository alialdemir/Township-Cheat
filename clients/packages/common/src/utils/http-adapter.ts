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
  type TokenResponseModel,
} from '@repo/core'
import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'
import { toastEmitter } from '@repo/core'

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

type TokenResponse = ResultOf<TokenResponseModel | TokenModel>

export class HttpClient implements HttpClientProvider {
  private instance: AxiosInstance
  private cachedToken: string | null = null
  private isRefreshing = false
  private refreshPromise: Promise<TokenModel | null> | null = null

  constructor(
    private tokenProvider: ITokenProvider,
    private languageProvider?: ILanguageProvider
  ) {
    this.instance = axios.create({ baseURL: BASE_URL_API })
    this.setupInterceptors()
  }

  private setupInterceptors() {
    this.instance.interceptors.request.use(async (request) => {
      if (FRONTEND_VERSION) {
        request.headers['X-Frontend-Version'] = FRONTEND_VERSION
      }

      const uiLang = await this.languageProvider?.getUILanguage?.()
      if (uiLang) request.headers['Accept-Language'] = uiLang

      const learnedLang = await this.languageProvider?.getLearnedLanguage?.()
      if (learnedLang) request.headers['x-Learned-Language'] = learnedLang

      if (isTokenExemptPath(request.url ?? '')) {
        return request
      }

      const token = await this.tokenProvider.getToken()
      if (!token?.accessToken) {
        await this.tokenProvider.clear?.()
        return Promise.reject(new Error('No token'))
      }

      this.cachedToken = token.accessToken
      request.headers.Authorization = `Bearer ${this.cachedToken}`
      return request
    })

    this.instance.interceptors.response.use(
      (res) => res,
      async (error) => {
        const originalRequest = error.config || {}
        const status = error?.response?.status
        const data = error?.response?.data
        const suppressErrorToast = originalRequest?.suppressErrorToast === true
        const isAuthExempt = isTokenExemptPath(originalRequest?.url ?? '')

        if (status === 401 && !isAuthExempt && !originalRequest?._retry) {
          originalRequest._retry = true
          const token = await this.tokenProvider.getToken()

          if (!token?.refreshToken) {
            await this.tokenProvider.clear?.()
            notifySessionExpired()
            return Promise.reject(data ?? error)
          }

          try {
            const newToken = await this.handleRefreshFlow(token)
            if (!newToken) {
              await this.tokenProvider.clear?.()
              notifySessionExpired()
              return Promise.reject(data ?? error)
            }
            originalRequest.headers = originalRequest.headers || {}
            originalRequest.headers.Authorization = `Bearer ${newToken.accessToken}`
            return this.instance(originalRequest)
          } catch (err) {
            await this.tokenProvider.clear?.()
            notifySessionExpired()
            return Promise.reject(err)
          }
        }

        if (status === 401 && !isAuthExempt) {
          await this.tokenProvider.clear?.()
          notifySessionExpired()
          return Promise.reject(data ?? error)
        }

        const message = data?.message || (Array.isArray(data?.errors) ? data.errors[data.errors.length - 1] : undefined)
        if (message && !suppressErrorToast) {
          toastEmitter.error(String(message))
        }

        return Promise.reject(data ?? error)
      }
    )
  }

  private async handleRefreshFlow(currentToken: TokenModel): Promise<TokenModel | null> {
    if (this.isRefreshing && this.refreshPromise) return this.refreshPromise

    this.isRefreshing = true
    this.refreshPromise = (async () => {
      try {
        if (!currentToken.refreshToken) return null

        const refreshClient = axios.create({ baseURL: BASE_URL_API })
        const response = await refreshClient.post<TokenResponse>('/Auth/refresh', {
          refreshToken: currentToken.refreshToken,
          clientId: CLIENT_ID ?? undefined,
        })

        const refreshed = (response?.data as any)?.data
        if ((response?.data as any)?.isSuccess && refreshed?.accessToken) {
          const next: TokenModel = {
            ...currentToken,
            ...refreshed,
            accessToken: refreshed.accessToken,
            refreshToken: refreshed.refreshToken ?? currentToken.refreshToken,
          }
          await this.tokenProvider.setToken(next)
          this.cachedToken = next.accessToken
          return next
        }

        return null
      } finally {
        this.isRefreshing = false
        this.refreshPromise = null
      }
    })()

    return this.refreshPromise
  }

  get<T = any>(url: string, config?: AxiosRequestConfig) {
    return this.instance.get<T>(url, config).then((res) => res.data)
  }

  post<T = any>(url: string, body?: any, config?: AxiosRequestConfig) {
    return this.instance.post<T>(url, body, config).then((res) => res.data)
  }

  put<T = any>(url: string, body?: any, config?: AxiosRequestConfig) {
    return this.instance.put<T>(url, body, config).then((res) => res.data)
  }

  delete<T = any>(url: string, config?: AxiosRequestConfig) {
    return this.instance.delete<T>(url, config).then((res) => res.data)
  }
}
