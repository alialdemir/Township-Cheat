import Script from 'next/script'

/**
 * Runtime configuration bridge.
 *
 * Next.js inlines every `NEXT_PUBLIC_*` reference at build time -- in server
 * code too -- so those names can never carry a per-environment value. The
 * unprefixed names below are left alone by the compiler and therefore read the
 * pod's actual env when the request is served, which is what lets a single
 * image run against any API host.
 *
 * The values are handed to the browser as `window.__ENV__`; `config-global.ts`
 * in @my/core reads that first and falls back to `process.env` so the Expo
 * build keeps working unchanged.
 */

export type RuntimeEnv = {
  API_URL: string
  CLIENT_ID: string
  FRONTEND_VERSION: string
}

export const readRuntimeEnv = (): RuntimeEnv => ({
  API_URL: process.env.API_URL ?? '',
  CLIENT_ID: process.env.CLIENT_ID ?? '',
  FRONTEND_VERSION: process.env.FRONTEND_VERSION ?? '',
})

/**
 * Rendered in <head> so it runs before any bundle chunk evaluates
 * config-global.ts. Escapes `<` and the U+2028/U+2029 line terminators, which
 * are legal in JSON but terminate a line inside a script body.
 */
export const RuntimeEnvScript = () => {
  const serialized = JSON.stringify(readRuntimeEnv()).replace(
    /[<\u2028\u2029]/g,
    (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, '0')}`
  )

  return (
    <Script
      id="runtime-env"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{ __html: `window.__ENV__=${serialized}` }}
    />
  )
}
