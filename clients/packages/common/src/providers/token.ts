import { SESSION_KEY, type ITokenProvider, type StoreProvider, type TokenModel } from '@my/core'

export class TokenProvider implements ITokenProvider {
  constructor(private store: StoreProvider) {}

  async getToken(): Promise<TokenModel | undefined> {
    const session = await this.store.getStore<TokenModel>(SESSION_KEY)
    return session ?? undefined
  }

  async setToken(token: TokenModel): Promise<void> {
    await this.store.setStore<TokenModel>(SESSION_KEY, token)
  }

  async clear(): Promise<void> {
    await this.store.deleteStore(SESSION_KEY)
  }
}
