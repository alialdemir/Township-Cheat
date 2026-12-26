import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['app', 'common', 'config', 'core', 'query', 'ui'].map((p) => `@repo/${p}`),
  turbopack: {
    resolveAlias: { 'react-native': 'react-native-web' },
    resolveExtensions: ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.jsx', '.js', '.mjs', '.json'],
  },
}

export default nextConfig
