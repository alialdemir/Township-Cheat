'use client'
import { config } from '@repo/config'
import { createQueryClient } from '@repo/query'
import { QueryClientProvider } from '@tanstack/react-query'
import { type ReactNode, useState } from 'react'
import { TamaguiProvider } from 'tamagui'

export function Provider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(createQueryClient)

  return (
    <QueryClientProvider client={queryClient}>
      <TamaguiProvider config={config} defaultTheme="light">
        {children}
      </TamaguiProvider>
    </QueryClientProvider>
  )
}
