import { TokenModel } from '../user/token'

export interface ITokenProvider {
  getToken(): Promise<TokenModel | undefined>
  setToken(token: TokenModel): Promise<void>
  clear(): Promise<void>
}
