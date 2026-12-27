import React from 'react'

type Provider = [React.ComponentType<any>, Record<string, unknown>?]

export const composeProviders = (...providers: Provider[]) => {
  return ({ children }: { children: React.ReactNode }) =>
    providers.reduceRight(
      (acc, [Provider, props = {}]) => <Provider {...props}>{acc}</Provider>,
      children
    )
}
