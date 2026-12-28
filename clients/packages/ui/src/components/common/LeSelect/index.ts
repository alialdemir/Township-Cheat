const LeSelectModule: {
  LeSelect: React.FC<any>
  LeMultiSelect: React.FC<any>
} = require('./LeSelect')

export type { LeSelectProps, LeMultiSelectProps, SelectOption, SelectedValue } from './LeSelect'

export const LeSelect = LeSelectModule.LeSelect
export const LeMultiSelect = LeSelectModule.LeMultiSelect
