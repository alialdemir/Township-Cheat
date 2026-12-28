/** @type {import('next').NextConfig} */
module.exports = {
  output: 'standalone',
  async redirects() {
    return [{ source: '/', destination: '/landing', permanent: false }]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  transpilePackages: [
    'solito',
    'react-native-web',
    '@tamagui/react-native-svg',
    '@tamagui/next-theme',
    'lucide-react-native',
    'expo-linking',
    'expo-constants',
    'expo-modules-core',
    '@tamagui/tailwind',
  ],
  experimental: {
    scrollRestoration: true,
    optimizePackageImports: [
      '@tamagui/lucide-icons',
      'lucide-react-native',
      '@my/ui',
      '@my/app',
      'tamagui',
    ],
  },
  turbopack: {
    resolveAlias: {
      'react-native': 'react-native-web',
      'react-native-svg': '@tamagui/react-native-svg',
      'react-native-safe-area-context': './shims/react-native-safe-area-context.js',
    },
    resolveExtensions: [
      '.web.tsx',
      '.web.ts',
      '.web.js',
      '.web.jsx',
      '.tsx',
      '.ts',
      '.js',
      '.jsx',
      '.json',
    ],
  },
}
