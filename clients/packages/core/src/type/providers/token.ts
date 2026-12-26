export interface TokenModel {
  tokenType: string
  accessToken: string
  expiresIn: number
  refreshToken: string
}

export interface TokenResponseModel extends TokenModel {
  refreshExpiresIn?: number
  scope?: string
}

export interface ITokenProvider {
  getToken(): Promise<TokenModel | undefined>
  setToken(token: TokenModel): Promise<void>
  clear(): Promise<void>
}
