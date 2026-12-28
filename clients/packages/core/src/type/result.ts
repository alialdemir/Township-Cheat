export enum ResultStatus {
  Ok = 'Ok',
  Created = 'Created',
  NotContent = 'NotContent',
  Invalid = 'Invalid',
  Unauthorized = 'Unauthorized',
  Forbidden = 'Forbidden',
  NotFound = 'NotFound',
  Conflict = 'Conflict',
  Error = 'Error',
}

export interface IResultData {}

export interface ValidationError {
  fieldName: string
  errorMessage: string
}

export interface Result {
  hasInvalid: boolean
  status: ResultStatus
  isSuccess: boolean
  message?: string | null
  errors: string[]
  validationErrors: ValidationError[]
}

export interface ResultOf<T> extends Result {
  data?: T | null
}

export interface PaginatedList<T> {
  data: T[]
  pageNumber: number
  totalPages: number
  totalCount: number
  isSuccess: boolean
  hasPreviousPage: boolean
  hasNextPage: boolean
}
