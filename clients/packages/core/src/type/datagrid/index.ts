export type SortOrder = 'asc' | 'desc' | ''

export type DataGridColumnType = 'text' | 'actions' | 'boolean' | 'copy' | 'date'

/** When set on an action, `onPress` only runs after the user confirms the dialog. */
export interface DataGridActionConfirm<TRow = any> {
  title?: string
  /** Body of the dialog. Can be derived from the row. */
  description?: string | ((row: TRow) => string)
  /** Label of the confirming button. Defaults to `Delete` when the action is `isDeleted`, otherwise to the action text. */
  confirmText?: string
  /** Label of the dismissing button. Defaults to `Cancel`. */
  cancelText?: string
}

export interface DataGridAction<TRow = any> {
  /** Label of the list item. Can be derived from the row. */
  text: string | ((row: TRow) => string)
  onPress: (row: TRow) => void
  icon?: React.FunctionComponent<{ size?: any; color?: any }> | React.JSX.Element
  /** Destructive action: rendered in red and always pushed to the bottom of the list. */
  isDeleted?: boolean
  disabled?: boolean | ((row: TRow) => boolean)
  /** Hide the action for a specific row. */
  hidden?: (row: TRow) => boolean
  /** Ask for confirmation before running `onPress`. */
  confirm?: DataGridActionConfirm<TRow>
}

export interface DataGridColumn<T = string> {
  key: T
  label?: string
  /**
   * `actions` renders the `actions` list, `boolean` renders a badge instead of the raw value,
   * `copy` renders the value next to a copy to clipboard button, `date` renders a timestamp as a
   * day. Defaults to `text`. A `render` of your own always wins over the type.
   */
  type?: DataGridColumnType
  sortable?: boolean
  render?: (value: any, row: any) => React.ReactNode
  /**
   * Relative share of the grid width (larger values get more room). Columns stretch to fill the
   * available width; on narrow screens this value becomes the fixed width inside the horizontal
   * scroll area. Defaults to 150.
   */
  width?: number | string
  /** Only used when `type` is `actions`. */
  actions?: DataGridAction[]
  /** Only used when `type` is `boolean`. Badge label for a truthy value. Defaults to `Active`. */
  trueText?: string
  /** Only used when `type` is `boolean`. Badge label for a falsy value. Defaults to `Passive`. */
  falseText?: string
  /** Only used when `type` is `copy`. Name shown in the toast, e.g. `Reference code`. */
  copyLabel?: string
}

export interface DataGridState {
  page: number
  pageSize: number
  search: string
  sortField: string
  sortOrder: SortOrder
  filters: Record<string, string>
}

export interface DataGridRequest extends DataGridState {
  filters: Record<string, string>
}

export interface DataGridResponse<T> {
  data: T[]
  pageNumber: number
  totalPages: number
  totalCount: number
  hasPreviousPage: boolean
  hasNextPage: boolean
}

export interface UseDataGridOptions<TRequest> {
  endpoint: string
  initialPageSize?: number
  debounceMs?: number
  keepPreviousData?: boolean
}

export interface DataGridFilter {
  key: string
  label: string
  type: 'select' | 'multiselect' | 'text' | 'date'
  options?: { label: string; value: string }[]
  placeholder?: string
}
