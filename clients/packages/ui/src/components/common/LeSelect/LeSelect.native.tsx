'use client'

import React from 'react'
import { FlatList } from 'react-native'
import { useFormContext, Controller } from 'react-hook-form'
import {
  Text,
  Input,
  Button,
  Checkbox,
  Sheet,
  isWeb,
  useTheme,
} from 'tamagui'
import { LeText } from '../LeText'
import { LeButton } from '../LeButton'
import { Core } from '@my/ui'

// Shared look for LeSelect and LeMultiSelect — both must render identically
export { CONTROL_BACKGROUND, PLACEHOLDER_COLOR } from '../hook-form/formControlTokens'

/**
 * LeSelect / LeMultiSelect (no Tamagui <Select>).
 * On every platform (iOS, Android, web) pressing the trigger opens a
 * half-height bottom action sheet with a header (title + close icon),
 * a search field and a scrollable option list. The sheet is fully controlled,
 * so it can only open when the trigger is pressed.
 */

export interface SelectOption {
  label: string
  value: string
  /** Optional leading content shown on the left of the option row (flag, badge, icon). */
  leadingContent?: React.ReactNode
}

export interface SelectedValue {
  value: string
  label: string
}

const triggerStyle = {
  width: '100%',
  height: 'auto',
  // backgroundColor: CONTROL_BACKGROUND,
  borderWidth: 1,
  borderColor: '$borderColor',
  rounded: 8,
  px: 12,
  py: 10,
  hoverStyle: { borderColor: '$borderColorHover' },
} as const

const optionStyle = {
  items: 'center',
  gap: '$2',
  px: '$3',
  py: '$3',
  rounded: 6,
  backgroundColor: 'transparent',
  cursor: 'pointer',
  hoverStyle: { backgroundColor: '$color3' },
  // pressStyle: { backgroundColor: '$backgroundHover' },
} as const

// Case, diacritic and Turkish dotted/dotless "i" insensitive: "Istanbul" ~ "İstanbul" ~ "ıstanbul"
const normalize = (value: string) =>
  value
    .toLocaleLowerCase('en')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .trim()

// ----------------------------------------------------------------------
// Shared picker (no form logic)
// ----------------------------------------------------------------------

interface PickerProps {
  options: SelectOption[]
  selected: string[]
  onChange: (next: string[]) => void
  title?: string
  placeholder?: string
  multiple?: boolean
  checkbox?: boolean
  clearable?: boolean
  searchable?: boolean
  searchPlaceholder?: string
  onSearchChange?: (query: string) => void
  emptyText?: string
  doneText?: string
  /** Sheet height as a percentage of the screen */
  snapPoint?: number
  hasError?: boolean
  triggerProps?: Record<string, any>
  /** Merges into the trigger; use e.g. { borderWidth: 0, padding: 0 } for a bare trigger. */
  triggerStyle?: Record<string, any>
  renderTrigger?: (selected: SelectedValue) => React.ReactNode
  /** Standalone custom trigger: keep the trigger sized to its content instead of stretching it. */
  compact?: boolean
  onOpenChange?: (open: boolean) => void
  /** Server-side paging: asked for more when the list is scrolled to its end. */
  onEndReached?: () => void
  hasMore?: boolean
  loadingMore?: boolean
  loadingText?: string
}

const Picker = ({
  options,
  selected,
  onChange,
  title,
  placeholder,
  multiple = false,
  checkbox = true,
  clearable = false,
  searchable = true,
  searchPlaceholder = 'Search...',
  onSearchChange,
  emptyText = 'No results',
  doneText = 'Done',
  snapPoint = 50,
  hasError = false,
  triggerProps,
  triggerStyle: triggerOverrides,
  renderTrigger,
  compact = false,
  onOpenChange,
  onEndReached,
  hasMore = false,
  loadingMore = false,
  loadingText = 'Loading…',
}: PickerProps) => {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const [selectedLabels, setSelectedLabels] = React.useState<Record<string, string>>({})
  const theme = useTheme()

  // Long option lists (e.g. the genres picker with dozens of entries) are
  // rendered in pages so the action sheet stays responsive on mobile.
  const PAGE_SIZE = 30
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE)

  React.useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [open, query])

  const handleOpenChange = (next: boolean) => {
    setOpen(next)
    onOpenChange?.(next)
    if (!next) {
      setQuery('')
      onSearchChange?.('')
    }
  }

  React.useEffect(() => {
    setSelectedLabels((current) => {
      const next: Record<string, string> = {}
      for (const value of selected) {
        const label = options.find((option) => option.value === value)?.label ?? current[value]
        if (label) next[value] = label
      }
      const unchanged =
        Object.keys(next).length === Object.keys(current).length &&
        Object.entries(next).every(([value, label]) => current[value] === label)
      return unchanged ? current : next
    })
  }, [options, selected])

  const displayValue = selected.length
    ? selected
        .map(
          (value) => options.find((item) => item.value === value)?.label ?? selectedLabels[value]
        )
        .filter((label): label is string => !!label)
        .join(', ')
    : (placeholder ?? 'Select...')

  const filtered = React.useMemo(() => {
    const q = normalize(query)
    if (!q) return options
    return options.filter((option) => normalize(option.label).includes(q))
  }, [onSearchChange, options, query])

  const handleSearchChange = (next: string) => {
    setQuery(next)
    onSearchChange?.(next)
  }

  const handleEndReached = () => {
    if (onEndReached) {
      if (hasMore && !loadingMore) onEndReached()
      return
    }

    if (visibleCount < filtered.length) {
      setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filtered.length))
    }
  }

  const pick = (value: string) => {
    if (multiple) {
      onChange(
        selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value]
      )
      return
    }
    onChange([value])
    handleOpenChange(false)
  }

  const clear = () => {
    onChange([])
    handleOpenChange(false)
  }

  const showClearRow = clearable && !multiple && !!placeholder && !query

  const renderOptionRow = ({ item: option }: { item: SelectOption }) => {
    const isSelected = selected.includes(option.value)
    return (
      <Core.XStack
        {...optionStyle}
        key={option.value}
        onPress={() => pick(option.value)}
      >
        {multiple && checkbox && (
          // Row handles the press; checkbox is display-only to avoid double toggles
          <Checkbox
            checked={isSelected}
            pointerEvents="none"
          >
            <Checkbox.Indicator>
              <Check size={12} />
            </Checkbox.Indicator>
          </Checkbox>
        )}
        {option.leadingContent}
        <Text
          flex={1}
          color={theme.color}
        >
          {option.label}
        </Text>
        {(!multiple || !checkbox) && isSelected && <Check size={16} />}
      </Core.XStack>
    )
  }

  const listHeader = showClearRow ? (
    <Core.XStack
      {...optionStyle}
      onPress={clear}
    >
      <Text
        flex={1}
        color={theme.placeholderColor}
      >
        {placeholder}
      </Text>
    </Core.XStack>
  ) : null

  const listFooter = (
    <Core.YStack width="100%">
      {loadingMore && (
        <Text
          color={theme.placeholderColor}
          text="center"
          py="$3"
        >
          {loadingText}
        </Text>
      )}
      {!filtered.length && !loadingMore && (
        <Text
          color={theme.placeholderColor}
          text="center"
          py="$4"
        >
          {emptyText}
        </Text>
      )}
    </Core.YStack>
  )

  return (
    <>
      <Core.XStack
        {...triggerStyle}
        {...triggerOverrides}
        {...(compact
          ? {
              // Custom trigger: never stretch across the parent, so the tap
              // target matches the visible flag/pill instead of the whole width.
              alignSelf: triggerOverrides?.alignSelf ?? 'flex-start',
              ...(triggerOverrides?.width == null ? { width: 'auto' } : {}),
            }
          : null)}
        items="center"
        gap="$2"
        cursor="pointer"
        onPress={() => handleOpenChange(true)}
        {...triggerProps}
        {...(hasError ? { borderColor: '$red10' } : null)}
      >
        {renderTrigger ? (
          // pointerEvents="none" so the custom content can never claim the touch
          // responder (e.g. pressStyle content) and swallow the trigger's onPress.
          <Core.XStack
            pointerEvents="none"
            items="center"
            alignSelf="stretch"
          >
            {renderTrigger({ value: selected[0] ?? '', label: displayValue })}
          </Core.XStack>
        ) : (
          <>
            <Text
              flex={1}
              numberOfLines={1}
              color={selected.length ? theme.color : theme.placeholderColor}
            >
              {displayValue}
            </Text>
            <ChevronDown
              size={16}
              color={theme.placeholderColor}
            />
          </>
        )}
      </Core.XStack>

      <Sheet
        modal
        open={open}
        onOpenChange={handleOpenChange}
        snapPoints={[snapPoint]}
        snapPointsMode="percent"
        // Liste aşağı kaydırılınca sheet sürüklenip kapanmasın. disableDrag,
        // sheet'in panResponder'ını hiç kurmadığı için liste gesture'ı sheet'e
        // sıçramıyor; kapanma sadece X / seçim / Done ile oluyor.
        // (Sheet.ScrollView'in scrollBridge'i aşağı drag'de scroll'u kilitleyip
        // sheet'i sürüklüyordu, dismissOnSnapToBottom bunu engellemiyordu)
        disableDrag
        dismissOnSnapToBottom={false}
        moveOnKeyboardChange
        zIndex={100_000}
      >
        <Sheet.Overlay backgroundColor="transparent" />
        <Sheet.Frame
          px="$3"
          pt="$2"
          pb="$4"
          backgroundColor={theme.background}
          gap="$3"
        >
          {/* Header: title + close icon */}
          <Core.XStack
            items="center"
            justify="space-between"
            gap="$2"
          >
            <Text
              flex={1}
              numberOfLines={2}
              fontSize={16}
              fontWeight="600"
              color={theme.color}
            >
              {title ?? ''}
            </Text>
            <Button
              size="$3"
              circular
              chromeless
              icon={
                <X
                  size={20}
                  color={theme.color}
                />
              }
              onPress={() => handleOpenChange(false)}
              aria-label="Close"
            />
          </Core.XStack>

          {searchable && (
            <Core.XStack
              items="center"
              gap="$2"
              // backgroundColor={CONTROL_BACKGROUND}
              borderWidth={1}
              borderColor={theme.borderColor}
              rounded={8}
              px={12}
            >
              <Search
                size={16}
                color={theme.placeholderColor}
              />
              <Input
                flex={1}
                value={query}
                onChangeText={handleSearchChange}
                placeholder={searchPlaceholder}
                placeholderTextColor={theme.placeholderColor as any}
                autoFocus={isWeb}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
                color="$color1"
                borderWidth={0}
                backgroundColor="transparent"
                px={0}
                focusStyle={{ borderWidth: 0, outlineWidth: 0 }}
              />
            </Core.XStack>
          )}

          <FlatList
            data={onEndReached ? filtered : filtered.slice(0, visibleCount)}
            keyExtractor={(option) => option.value}
            renderItem={renderOptionRow}
            ListHeaderComponent={listHeader}
            ListFooterComponent={listFooter}
            onEndReached={handleEndReached}
            onEndReachedThreshold={0.6}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            style={{ flex: 1 }}
          />

          {multiple && (
            <LeButton
              onPress={() => handleOpenChange(false)}
              text={selected.length ? `${doneText} (${selected.length})` : doneText}
            />
          )}
        </Sheet.Frame>
      </Sheet>
    </>
  )
}

const FieldFooter = ({
  error,
  helperText,
}: {
  error?: { message?: string }
  helperText?: React.ReactNode
}) => {
  if (!error && !helperText) return null
  return (
    <Text
      fontSize={12}
      color={error ? '$red10' : '$gray10'}
    >
      {error ? error.message : helperText}
    </Text>
  )
}

// ----------------------------------------------------------------------
// LeSelect (single)
// ----------------------------------------------------------------------

export interface LeSelectProps {
  /** Form mode: binds to a LeFormProvider field. Leave out for standalone mode. */
  name?: string
  label?: string
  title?: string
  placeholder?: string
  helperText?: React.ReactNode
  options: SelectOption[]
  rules?: any
  /** Shows the placeholder as the first row so the value can be cleared */
  clearable?: boolean
  searchable?: boolean
  searchPlaceholder?: string
  onSearchChange?: (query: string) => void
  emptyText?: string
  /** Sheet height in % of the screen (default 50) */
  snapPoint?: number
  /** Kept for backwards compatibility; not used by the sheet */
  maxHeight?: number
  /** Standalone mode (controlled). */
  value?: string
  /** Standalone mode (uncontrolled initial value). */
  defaultValue?: string
  /** Standalone mode: change callback. */
  onValueChange?: (value: string) => void
  /** Overrides the trigger content (default: selected label + chevron). The chevron is skipped when set. */
  renderTrigger?: (selected: SelectedValue) => React.ReactNode
  /** Merges into the trigger; use e.g. { borderWidth: 0, padding: 0 } for a bare trigger. */
  triggerStyle?: Record<string, any>
  /** Informational open callback; the open state stays internal (uncontrolled). */
  onOpenChange?: (open: boolean) => void
  [key: string]: any
}

export const LeSelect = ({
  name,
  value,
  defaultValue,
  onValueChange,
  renderTrigger,
  onOpenChange,
  triggerStyle,
  label,
  title,
  placeholder,
  helperText,
  options,
  rules,
  clearable = false,
  searchable = true,
  searchPlaceholder,
  onSearchChange,
  emptyText,
  snapPoint,
  maxHeight: _maxHeight,
  align: _align,
  ...other
}: LeSelectProps) => {
  // RHF's useFormContext returns undefined when no provider is present
  // (it does not throw), so the same component serves form and standalone use.
  const formContext: { control?: any } | null = (useFormContext() as any) ?? null

  // A custom trigger (flag, pill) paints its own chrome: never stretch it across
  // the parent the way a form field does, or the tap target ends up a lot wider
  // than the visible element.
  const compact = !(name && formContext?.control) && !!renderTrigger

  const renderField = (
    fieldValue: string,
    onChangeValue: (next: string) => void,
    error?: { message?: string }
  ) => (
    <Core.YStack
      width={compact ? 'auto' : '100%'}
      gap="$1"
    >
      <LeText label={label} />

      <Picker
        options={options}
        title={title ?? label ?? placeholder}
        placeholder={placeholder}
        clearable={clearable}
        searchable={searchable}
        searchPlaceholder={searchPlaceholder}
        onSearchChange={onSearchChange}
        emptyText={emptyText}
        snapPoint={snapPoint}
        hasError={!!error}
        triggerProps={other}
        triggerStyle={triggerStyle}
        renderTrigger={renderTrigger}
        compact={compact}
        onOpenChange={onOpenChange}
        selected={fieldValue != null && fieldValue !== '' ? [String(fieldValue)] : []}
        onChange={(next) => onChangeValue(next[0] ?? '')}
      />

      <FieldFooter
        error={error}
        helperText={helperText}
      />
    </Core.YStack>
  )

  if (name && formContext?.control) {
    return (
      <Controller
        name={name}
        control={formContext.control}
        rules={rules}
        render={({ field, fieldState: { error } }) =>
          renderField(field.value ?? '', (next) => field.onChange(next), error)
        }
      />
    )
  }

  const [stateValue, setStateValue] = React.useState(defaultValue ?? '')
  const isControlled = value !== undefined
  const current = isControlled ? (value ?? '') : stateValue

  const handleChange = (next: string) => {
    if (!isControlled) setStateValue(next)
    onValueChange?.(next)
  }

  return renderField(current, handleChange)
}

// ----------------------------------------------------------------------
// LeMultiSelect
// ----------------------------------------------------------------------

export interface LeMultiSelectProps {
  /** Form mode: binds to a LeFormProvider field. Leave out for standalone mode. */
  name?: string
  label?: string
  title?: string
  placeholder?: string
  helperText?: React.ReactNode
  options: SelectOption[]
  rules?: any
  checkbox?: boolean
  searchable?: boolean
  searchPlaceholder?: string
  onSearchChange?: (query: string) => void
  emptyText?: string
  doneText?: string
  /** Sheet height in % of the screen (default 50) */
  snapPoint?: number
  /** Kept for backwards compatibility; not used by the sheet */
  maxHeight?: number
  /** Standalone mode (controlled). */
  values?: string[]
  /** Standalone mode (uncontrolled initial values). */
  defaultValues?: string[]
  /** Standalone mode: change callback. */
  onValuesChange?: (values: string[]) => void
  /** Overrides the trigger content (default: selected labels + chevron). The chevron is skipped when set. */
  renderTrigger?: (selected: SelectedValue) => React.ReactNode
  /** Merges into the trigger; use e.g. { borderWidth: 0, padding: 0 } for a bare trigger. */
  triggerStyle?: Record<string, any>
  /** Informational open callback; the open state stays internal (uncontrolled). */
  onOpenChange?: (open: boolean) => void
  /** Server-side paging: asked for more when the option list is scrolled to its end. */
  onEndReached?: () => void
  hasMore?: boolean
  loadingMore?: boolean
  loadingText?: string
  [key: string]: any
}

export const LeMultiSelect = ({
  name,
  values,
  defaultValues,
  onValuesChange,
  renderTrigger,
  onOpenChange,
  triggerStyle,
  label,
  title,
  placeholder,
  helperText,
  options,
  rules,
  checkbox = true,
  searchable = true,
  searchPlaceholder,
  onSearchChange,
  emptyText,
  doneText,
  snapPoint,
  maxHeight: _maxHeight,
  onEndReached,
  hasMore,
  loadingMore,
  loadingText,
  ...other
}: LeMultiSelectProps) => {
  const formContext: { control?: any } | null = (useFormContext() as any) ?? null

  const compact = !(name && formContext?.control) && !!renderTrigger

  const renderField = (
    selected: string[],
    onChangeValues: (next: string[]) => void,
    error?: { message?: string }
  ) => (
    <Core.YStack
      width={compact ? 'auto' : '100%'}
      gap="$1"
    >
      <LeText label={label} />

      <Picker
        multiple
        options={options}
        title={title ?? label ?? placeholder}
        placeholder={placeholder}
        checkbox={checkbox}
        searchable={searchable}
        searchPlaceholder={searchPlaceholder}
        onSearchChange={onSearchChange}
        emptyText={emptyText}
        doneText={doneText}
        snapPoint={snapPoint}
        hasError={!!error}
        triggerProps={other}
        triggerStyle={triggerStyle}
        renderTrigger={renderTrigger}
        compact={compact}
        onOpenChange={onOpenChange}
        onEndReached={onEndReached}
        hasMore={hasMore}
        loadingMore={loadingMore}
        loadingText={loadingText}
        selected={selected}
        onChange={(next) => onChangeValues(next)}
      />

      <FieldFooter
        error={error}
        helperText={helperText}
      />
    </Core.YStack>
  )

  if (name && formContext?.control) {
    return (
      <Controller
        name={name}
        control={formContext.control}
        rules={rules}
        render={({ field, fieldState: { error } }) => {
          // The form value may arrive as undefined or a single value
          const selected: string[] = Array.isArray(field.value)
            ? field.value
            : field.value != null && field.value !== ''
              ? [field.value]
              : []

          return renderField(selected, (next) => field.onChange(next), error)
        }}
      />
    )
  }

  const [stateValues, setStateValues] = React.useState(defaultValues ?? [])
  const isControlled = values !== undefined
  const current = isControlled ? (values ?? []) : stateValues

  const handleChange = (next: string[]) => {
    if (!isControlled) setStateValues(next)
    onValuesChange?.(next)
  }

  return renderField(current, handleChange)
}
