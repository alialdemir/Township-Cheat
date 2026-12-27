import Script from 'next/script'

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
