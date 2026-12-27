import { emitAuthEvent } from './auth-events'

export const navigateToLogin = () => {
  emitAuthEvent({ type: 'LOGIN_REQUIRED' })
}

// A failed token refresh means the session is gone for good: clear it and force the login flow
// instead of only asking for login, otherwise the stale `isAuthenticated` state would bounce the
// user straight back out of the login screen.
export const notifySessionExpired = () => {
  emitAuthEvent({ type: 'SESSION_EXPIRED' })
}
