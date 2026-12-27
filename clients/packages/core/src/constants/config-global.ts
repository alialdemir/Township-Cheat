// On web the config is delivered at runtime: the Next.js root layout renders a
// window.__ENV__ script from the pod's own env, so one image can serve any
// environment. NEXT_PUBLIC_/EXPO_PUBLIC_ are the build-time fallbacks that keep
// local dev and the Expo build working.
type RuntimeEnv = {
  API_URL?: string
  CLIENT_ID?: string
  FRONTEND_VERSION?: string
}

const runtimeEnv: RuntimeEnv = (globalThis as { __ENV__?: RuntimeEnv }).__ENV__ ?? {}

const BASE_URL =
  runtimeEnv.API_URL ||
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.EXPO_PUBLIC_API_URL ||
  ''

const BASE_URL_API = `${BASE_URL}/api`

const CLIENT_ID =
  runtimeEnv.CLIENT_ID ||
  process.env.CLIENT_ID ||
  process.env.NEXT_PUBLIC_CLIENT_ID ||
  process.env.EXPO_PUBLIC_CLIENT_ID

const FRONTEND_VERSION =
  runtimeEnv.FRONTEND_VERSION ||
  process.env.FRONTEND_VERSION ||
  process.env.NEXT_PUBLIC_FRONTEND_VERSION ||
  process.env.EXPO_PUBLIC_FRONTEND_VERSION ||
  ''

const SESSION_KEY = 'session-info'
const UI_LANGUAGE_KEY = 'ui-language'
const THEME_STORAGE_KEY = 'township-theme'
const DEFAULT_THEME = 'light'
const IS_DEV = process.env.NODE_ENV === 'development'

export {
  BASE_URL,
  BASE_URL_API,
  CLIENT_ID,
  FRONTEND_VERSION,
  SESSION_KEY,
  UI_LANGUAGE_KEY,
  THEME_STORAGE_KEY,
  DEFAULT_THEME,
  IS_DEV,
}
