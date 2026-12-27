type JsonRecord = Record<string, unknown>

const OAUTH_ERROR_CODES = new Set([
  'invalid_grant',
  'invalid_request',
  'invalid_client',
  'invalid_token',
  'unauthorized_client',
  'unsupported_grant_type',
  'access_denied',
  'server_error',
])

const tryParseJson = (value: string): unknown => {
  try {
    return JSON.parse(value)
  } catch {
    return undefined
  }
}

/**
 * Identity-provider errors can arrive as a JSON document inside a plain string, sometimes
 * double-encoded (for example `"{\"error\":\"invalid_grant\"}"`). Surfacing that verbatim in a
 * toast or form leaks internals and looks like a crash to the user.
 */
export const isOpaqueJsonMessage = (message?: string | null): boolean => {
  const trimmed = message?.trim()
  if (!trimmed) return false

  const decoded = tryParseJson(trimmed)
  const candidates = typeof decoded === 'string' ? [trimmed, decoded.trim()] : [trimmed]

  return candidates.some((candidate) => {
    const parsed = tryParseJson(candidate)
    return (
      typeof parsed === 'object' &&
      parsed !== null &&
      (Array.isArray(parsed) || Object.keys(parsed).length > 0)
    )
  })
}

const unwrapJsonString = (value: string, depth = 0): unknown => {
  if (depth > 3) return value

  const parsed = tryParseJson(value.trim())
  return parsed === undefined ? value : unwrapJsonStringSafe(parsed, depth + 1)
}

const unwrapJsonStringSafe = (value: unknown, depth: number): unknown =>
  typeof value === 'string' ? unwrapJsonString(value, depth) : value

const isReadableMessage = (value: unknown): value is string => {
  if (typeof value !== 'string') return false

  const trimmed = value.trim()
  if (!trimmed || isOpaqueJsonMessage(trimmed)) return false

  // Quoted JSON strings are decoded by `unwrapJsonString` before they reach here.
  if (tryParseJson(trimmed) !== undefined && typeof tryParseJson(trimmed) === 'string') {
    return false
  }

  // An OAuth code is useful to a gateway, not to a person signing in. Prefer the API-supplied
  // description and only fall back to a localized message when no real text was returned.
  return !OAUTH_ERROR_CODES.has(trimmed.toLowerCase())
}

const extractMessage = (value: unknown, seen: unknown[] = [], depth = 0): string | undefined => {
  if (depth > 5 || value === null || value === undefined) return undefined

  if (isReadableMessage(value)) return value.trim()

  if (value instanceof Error) {
    const response = (value as Error & { response?: unknown }).response
    const responseMessage =
      response === undefined ? undefined : extractMessage(response, seen, depth + 1)
    return responseMessage ?? (isReadableMessage(value.message) ? value.message.trim() : undefined)
  }

  if (typeof value === 'string') {
    const unwrapped = unwrapJsonString(value)
    return unwrapped === value ? undefined : extractMessage(unwrapped, seen, depth + 1)
  }

  if (typeof value !== 'object' || seen.includes(value)) return undefined

  const nextSeen = [...seen, value]
  const record = value as JsonRecord

  // Axios-shaped errors hide the API body under `response.data`.
  if ('response' in record) {
    const fromResponse = extractMessage(record.response, nextSeen, depth + 1)
    if (fromResponse) return fromResponse
  }

  const directCandidates = [
    record.message,
    record.error_description,
    record.errorDescription,
    record.description,
    record.errorMessage,
    record.error,
  ]

  for (const candidate of directCandidates) {
    const message = extractMessage(candidate, nextSeen, depth + 1)
    if (message) return message
  }

  const errors = record.errors
  if (Array.isArray(errors)) {
    for (const candidate of errors) {
      const message = extractMessage(candidate, nextSeen, depth + 1)
      if (message) return message
    }
  } else if (errors) {
    const fromErrors = extractMessage(errors, nextSeen, depth + 1)
    if (fromErrors) return fromErrors
  }

  if ('data' in record) {
    return extractMessage(record.data, nextSeen, depth + 1)
  }

  return undefined
}

/**
 * Returns the human-readable message supplied by the API, unwrapping Keycloak bodies that were
 * serialized into a string. Falls back to `fallback` when the response carries only an OAuth code
 * (or nothing readable at all), so callers never have to render raw JSON.
 */
export const getApiErrorMessage = (error: unknown, fallback: string): string =>
  extractMessage(error) ?? fallback
