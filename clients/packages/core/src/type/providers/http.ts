export interface HttpClientProvider {
  get<T>(url: string, config?: any): Promise<T>
  post<T>(url: string, body?: any, config?: any): Promise<T>
  put<T>(url: string, body?: any, config?: any): Promise<T>
  delete<T>(url: string, config?: any, config2?: any): Promise<T>
}
