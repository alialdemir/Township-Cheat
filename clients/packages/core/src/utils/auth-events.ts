type AuthEvent =
  | { type: 'LOGIN_REQUIRED' }
  | { type: 'REGISTRATION_REQUIRED' }
  | { type: 'SESSION_EXPIRED' }

type Listener = (event: AuthEvent) => void

const listeners = new Set<Listener>()

export const emitAuthEvent = (event: AuthEvent) => {
  listeners.forEach((listener) => {
    listener(event)
  })
}

export const onAuthEvent = (listener: Listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
