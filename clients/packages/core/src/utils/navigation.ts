import { emitAuthEvent } from './auth-events'

export const navigateToLogin = () => {
  emitAuthEvent({ type: 'LOGIN_REQUIRED' })
}

export const notifySessionExpired = () => {
  emitAuthEvent({ type: 'SESSION_EXPIRED' })
}
