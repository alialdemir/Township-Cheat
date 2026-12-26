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
  isOpaqueJsonMessage,
  type TokenResponseModel,
} from '@my/core'
import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'
import { toastEmitter } from '@my/core'

const TOKEN_EXEMPT_PATHS = [
  '/Auth/login',
  '/Auth/register',
  '/Auth/refresh',
  '/Auth/forgot-password',
  '/Auth/reset-password',
  '/Languages',
  '/Genres',
  '/Moods',
  // Anonymous on the server: a visitor can read the price list before signing in. Matched on the
  // full path so the authenticated /Payments calls below it still require a token.
  '/Payments/Plans',
]

/**
 * Guest login is anonymous, but upgrading a guest is not: `/Auth/guest/upgrade` carries the
 * temporary access token so the backend knows which account to convert. The guest exemption is
 * therefore an exact path match, never a prefix/substring check.
 */
export const isTokenExemptPath = (url: string): boolean => {
  const path = url.split('?')[0].replace(/\/+$/, '')
  if (path === '/Auth/guest' || path.endsWith('/Auth/guest')) return true
  return TOKEN_EXEMPT_PATHS.some((exemptPath) => url.includes(exemptPath))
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
      // Her istekte frontend image versiyonunu tasa; SystemInfo ve diger
      // endpoint'ler bunu okuyabilir.
      if (FRONTEND_VERSION) {
        request.headers['X-Frontend-Version'] = FRONTEND_VERSION
      }

      const uiLang = await this.languageProvider.getUILanguage()
      if (uiLang) {
        request.headers['Accept-Language'] = uiLang
      }

      const learnedLang = await this.languageProvider.getLearnedLanguage()
      if (learnedLang) {
        request.headers['x-Learned-Language'] = learnedLang
      }

      // this.tokenProvider.clear()
      if (isTokenExemptPath(request.url ?? '')) {
        return request
      }

      const token = await this.tokenProvider.getToken()

      if (!token?.accessToken) {
        await this.tokenProvider.clear?.()
        // Having no token is the normal signed out state, not an authentication failure, so the
        // request is simply refused. Raising the login overlay here used to trap the visitor: any
        // page that reads a private endpoint while signed out — /pricing loads /Auth/me, for one —
        // ended up under a full screen, non dismissible login form with every control behind it
        // unclickable. Entry points that genuinely need a prompt (route guards, /login, checkout)
        // ask for one themselves.
        return Promise.reject(new Error('No token'))
      }

      this.cachedToken = token.accessToken
      request.headers.Authorization = `Bearer ${this.cachedToken}`

      return request
    })

    this.instance.interceptors.response.use(
      (res) => res,
      async (error) => {
        const originalRequest = error.config
        const status = error?.response?.status
        const data = error?.response?.data
        const suppressErrorToast = error?.config?.suppressErrorToast === true
        // Auth-exempt endpoints (login, refresh, public reads) reject with 401 for their own
        // reasons; they must never be mistaken for an expired session.
        const isAuthExempt = isTokenExemptPath(originalRequest?.url ?? '')

        // Authentication is handled before the generic error branch: a 401 body that carries
        // `errors` used to be treated as a plain failure and swallowed here, so the token was
        // never refreshed and the session was never ended.
        if (status === 401 && !isAuthExempt && !originalRequest?._retry) {
          originalRequest._retry = true

          const token = await this.tokenProvider.getToken()

          if (!token?.refreshToken) {
            await this.tokenProvider.clear?.()
            notifySessionExpired()
            return Promise.reject(data)
          }

          try {
            const newToken = await this.handleRefreshFlow(token)

            if (!newToken) {
              await this.tokenProvider.clear?.()
              notifySessionExpired()
              return Promise.reject(data)
            }

            originalRequest.headers.Authorization = `Bearer ${newToken.accessToken}`
            return this.instance(originalRequest)
          } catch (err) {
            await this.tokenProvider.clear?.()
            notifySessionExpired()
            return Promise.reject(err)
          }
        }

        // The request already carried a freshly refreshed token and was still refused, so the
        // session is unrecoverable: end it and let the login flow take over.
        if (status === 401 && !isAuthExempt) {
          await this.tokenProvider.clear?.()
          notifySessionExpired()
          return Promise.reject(data)
        }

        if (!data?.isSuccess && data?.errors) {
          const errors = data.errors as unknown[]
          const message = data?.message || errors?.[errors.length - 1]
          // The login form shows the API message in its own dialog. Avoid firing a second toast for
          // the same failure; other endpoints keep the toast behaviour.
          const isLoginRequest = originalRequest?.url?.includes('/Auth/login') ?? false
          if (message && !isOpaqueJsonMessage(message) && !suppressErrorToast && !isLoginRequest) {
            toastEmitter.error(message)
          }

          return Promise.reject(data)
        }

        return Promise.reject(data)
      }
    )
  }

  private async handleRefreshFlow(currentToken: TokenModel): Promise<TokenModel | null> {
    if (this.isRefreshing && this.refreshPromise) {
      return this.refreshPromise
    }

    this.isRefreshing = true

    this.refreshPromise = (async () => {
      try {
        if (!currentToken.refreshToken) {
          return null
        }

        const refreshClient = axios.create({ baseURL: BASE_URL_API })
        const response = await refreshClient.post<ResultOf<TokenResponseModel>>('/Auth/refresh', {
          refreshToken: currentToken.refreshToken,
          clientId: CLIENT_ID ?? undefined,
        })

        const refreshed = response?.data?.data
        if (response?.data?.isSuccess && refreshed) {
          await this.tokenProvider.setToken({
            ...currentToken,
            ...refreshed,
          } as TokenResponseModel)
          this.cachedToken = refreshed.accessToken
          return refreshed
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
    return this.instance.post<T>(url, body).then((res) => res.data)
  }

  put<T = any>(url: string, body?: any, config?: AxiosRequestConfig) {
    return this.instance.put<T>(url, body).then((res) => res.data)
  }

  delete<T = any>(url: string, config?: AxiosRequestConfig) {
    return this.instance.delete<T>(url, config).then((res) => res.data)
  }
}
