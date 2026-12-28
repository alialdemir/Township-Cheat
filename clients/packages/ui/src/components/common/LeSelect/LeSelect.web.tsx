'use client'

import React from 'react'
import { useFormContext, Controller } from 'react-hook-form'
import { YStack, XStack, Text, Input, Checkbox, Adapt, Sheet, Popover, isWeb } from 'tamagui'
import { LeText } from '../LeText'
import {
  CONTROL_BACKGROUND,
  CONTROL_COLOR,
  PLACEHOLDER_COLOR,
} from '../hook-form/formControlTokens'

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

interface LeSelectBaseProps {
  label?: string
  placeholder?: string
  helperText?: React.ReactNode
  options: SelectOption[]
  rules?: any
  maxHeight?: number
  searchable?: boolean
  searchPlaceholder?: string
  emptyText?: string
  /** Receives search input so callers can also filter options server-side. */
  onSearchChange?: (query: string) => void
  /** Overrides the trigger content (default: selected label + chevron). The chevron is skipped when set. */
  renderTrigger?: (selected: SelectedValue) => React.ReactNode
  /** Merges into the trigger; use e.g. { borderWidth: 0, padding: 0 } for a bare trigger. */
  triggerStyle?: Record<string, any>
  /** Panel alignment relative to the trigger: 'start' (left) or 'end' (right). Default 'start'. */
  align?: 'start' | 'end'
  /** Informational open callback; the open state stays internal (uncontrolled). */
  onOpenChange?: (open: boolean) => void
  [key: string]: any
}

export interface LeSelectProps extends LeSelectBaseProps {
  /** Form mode: binds to a LeFormProvider field. Leave out for standalone mode. */
  name?: string
  /** Standalone mode (controlled). */
  value?: string
  /** Standalone mode (uncontrolled initial value). */
  defaultValue?: string
  /** Standalone mode: change callback. */
  onValueChange?: (value: string) => void
}

const triggerStyle = {
  width: '100%',
  height: 'auto',
  backgroundColor: CONTROL_BACKGROUND,
  borderWidth: 1,
  borderColor: '$borderColor',
  rounded: 8,
  px: 12,
  py: 10,
  hoverStyle: { borderColor: '$borderColorHover' },
} as const

const panelStyle = {
  items: 'stretch',
  backgroundColor: CONTROL_BACKGROUND,
  borderWidth: 1,
  borderColor: '$borderColor',
  rounded: 8,
  p: '$1',
} as const

const optionStyle = {
  items: 'center',
  gap: '$2',
  px: '$3',
  py: '$2',
  rounded: 6,
  backgroundColor: 'transparent',
  cursor: 'pointer',
  hoverStyle: { backgroundColor: '$color3' },
} as const

const normalize = (value: string) =>
  value
    .toLocaleLowerCase('en')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .trim()

// Native sheet needs a fixed cap for the inner ScrollView (snapPointsMode="fit"
// has no height of its own), web uses the maxHeight prop.
const NATIVE_LIST_MAX_HEIGHT = 360

interface SelectFieldProps {
  value: string
  onValueChange: (value: string) => void
  error?: { message?: string }
  label?: string
  placeholder?: string
  helperText?: React.ReactNode
  options: SelectOption[]
  maxHeight?: number
  searchable?: boolean
  searchPlaceholder?: string
  emptyText?: string
  onSearchChange?: (query: string) => void
  renderTrigger?: (selected: SelectedValue) => React.ReactNode
  triggerStyle?: Record<string, any>
  align?: 'start' | 'end'
  /** Standalone custom trigger: keep the trigger sized to its content instead of stretching it. */
  compact?: boolean
  onOpenChange?: (open: boolean) => void
  [key: string]: any
}

const SelectField = ({
  value,
  onValueChange,
  error,
  label,
  placeholder,
  helperText,
  options,
  searchable = true,
  searchPlaceholder = 'Search...',
  emptyText = 'No results',
  onSearchChange,
  renderTrigger,
  triggerStyle: triggerOverrides,
  align = 'start',
  compact = false,
  onOpenChange,
  maxHeight = 220,
  ...other
}: SelectFieldProps) => {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const [selectedLabelCache, setSelectedLabelCache] = React.useState({ value: '', label: '' })
  // Measured so the popover panel matches the trigger width on native-touch
  const [triggerWidth, setTriggerWidth] = React.useState<number>()

  const handleOpenChange = (next: boolean) => {
    setOpen(next)
    onOpenChange?.(next)
    if (!next) {
      if (query) setQuery('')
      onSearchChange?.('')
    }
  }

  const selectedOption = options.find((option) => option.value === value)
  React.useEffect(() => {
    if (selectedOption) {
      setSelectedLabelCache({ value: selectedOption.value, label: selectedOption.label })
    }
  }, [selectedOption?.label, selectedOption?.value])

  const selectedLabel =
    value && selectedLabelCache.value === value
      ? (selectedOption?.label ?? selectedLabelCache.label)
      : (selectedOption?.label ?? '')
  const filteredOptions = React.useMemo(() => {
    if (!searchable || !query) return options
    const normalizedQuery = normalize(query)
    return options.filter((option) => normalize(option.label).includes(normalizedQuery))
  }, [options, onSearchChange, query, searchable])

  const handleSearchChange = (next: string) => {
    setQuery(next)
    onSearchChange?.(next)
  }

  const select = (next: string) => {
    onValueChange(next)
    handleOpenChange(false)
  }

  return (
    <YStack
      width={compact ? 'auto' : '100%'}
      gap="$1"
      onLayout={(event) => setTriggerWidth(event.nativeEvent.layout.width)}
    >
      <LeText label={label} />

      <Popover
        {...other}
        open={open}
        onOpenChange={handleOpenChange}
        placement={align === 'end' ? 'bottom-end' : 'bottom-start'}
        allowFlip
        stayInFrame
      >
        <Popover.Trigger asChild>
          <XStack
            // Tamagui forwards aria-expanded/aria-haspopup to this element; without an
            // explicit role it is a generic div and those ARIA attributes are invalid.
            role="button"
            {...triggerStyle}
            {...triggerOverrides}
            {...(compact
              ? {
                // Custom trigger: never stretch across the parent, so the tap
                // target matches the visible flag/pill instead of the whole width.
                alignSelf: 'flex-start',
                ...(triggerOverrides?.width == null ? { width: 'auto' } : {}),
              }
              : null)}
            items="center"
            gap="$2"
            cursor="pointer"
            backgroundColor={triggerOverrides?.backgroundColor ?? CONTROL_BACKGROUND}
            hoverStyle={
              triggerOverrides?.hoverStyle ?? {
                borderColor: '$borderColorHover',
                cursor: 'pointer',
              }
            }
            {...(error ? { borderColor: '$red10' } : null)}
          >
            {renderTrigger ? (
              renderTrigger({ value: value ?? '', label: selectedLabel })
            ) : (
              <>
                <Text
                  flex={1}
                  numberOfLines={1}
                  color={value ? CONTROL_COLOR : PLACEHOLDER_COLOR}
                >
                  {selectedLabel || placeholder || 'Select...'}
                </Text>
                <ChevronDown
                  size={16}
                  color={PLACEHOLDER_COLOR}
                />
              </>
            )}
          </XStack>
        </Popover.Trigger>

        {/* Native sheet on touch devices */}
        <Adapt
          when="sm"
          platform="touch"
        >
          <Sheet
            modal
            open={open}
            onOpenChange={handleOpenChange}
            dismissOnSnapToBottom
            snapPointsMode="fit"
          >
            <Sheet.Overlay />
            <Sheet.Frame p="$2">
              <Adapt.Contents />
            </Sheet.Frame>
          </Sheet>
        </Adapt>

        <Popover.Content
          {...panelStyle}
          animatePosition
          width={isWeb ? undefined : triggerWidth}
          minW={220}
          overflow="hidden"
          backgroundColor="$background"
        >
          {searchable && (
            <XStack
              items="center"
              gap="$2"
              borderWidth={1}
              borderColor="$borderColor"
              rounded={8}
              px="$3"
              mx="$1"
              mt="$1"
            >
              <Search
                size={16}
                color={PLACEHOLDER_COLOR}
              />
              <Input
                flex={1}
                value={query}
                onChangeText={handleSearchChange}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
                borderWidth={0}
                bg="transparent"
                color="$color8"
                placeholderTextColor="$color9"
                px={0}
                focusStyle={{ borderWidth: 0, outlineWidth: 0 }}
              />
            </XStack>
          )}
          <Popover.ScrollView
            maxH={isWeb ? maxHeight : NATIVE_LIST_MAX_HEIGHT}
            nestedScrollEnabled
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator
          >
            <YStack width="100%">
              {placeholder && (
                <XStack
                  {...optionStyle}
                  onPress={() => select('')}
                >
                  <Text
                    flex={1}
                    color={PLACEHOLDER_COLOR}
                  >
                    {placeholder}
                  </Text>
                  {value === '' && (
                    <Check
                      size={16}
                      color={PLACEHOLDER_COLOR}
                    />
                  )}
                </XStack>
              )}
              {filteredOptions.map((option) => {
                const isSelected = option.value === value
                return (
                  <XStack
                    {...optionStyle}
                    key={option.value}
                    onPress={() => select(option.value)}
                  >
                    {option.leadingContent}
                    <Text
                      flex={1}
                      color="$color"
                    >
                      {option.label}
                    </Text>
                    {isSelected && <Check size={16} />}
                  </XStack>
                )
              })}
              {filteredOptions.length === 0 && (
                <Text
                  px="$3"
                  py="$2"
                  color={PLACEHOLDER_COLOR}
                >
                  {emptyText}
                </Text>
              )}
            </YStack>
          </Popover.ScrollView>
        </Popover.Content>
      </Popover>

      {(!!error || helperText) && (
        <Text
          fontSize={12}
          color={error ? '$red10' : '$gray10'}
        >
          {error ? error.message : helperText}
        </Text>
      )}
    </YStack>
  )
}

export const LeSelect = ({
  name,
  value,
  defaultValue,
  onValueChange,
  ...fieldProps
}: LeSelectProps) => {
  // RHF's useFormContext returns undefined when no provider is present
  // (it does not throw), so the same component serves form and standalone use.
  const formContext: { control?: any } | null = (useFormContext() as any) ?? null

  const compact = !(name && formContext?.control) && !!fieldProps.renderTrigger

  if (name && formContext?.control) {
    return (
      <Controller
        name={name}
        control={formContext.control}
        rules={fieldProps.rules}
        render={({ field, fieldState: { error } }) => (
          <SelectField
            {...fieldProps}
            compact={compact}
            value={field.value ?? ''}
            error={error}
            onValueChange={(val) => field.onChange(val)}
          />
        )}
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

  return (
    <SelectField
      {...fieldProps}
      compact={compact}
      value={current}
      onValueChange={handleChange}
    />
  )
}

// ----------------------------------------------------------------------

interface LeMultiSelectBaseProps {
  label?: string
  placeholder?: string
  helperText?: React.ReactNode
  options: SelectOption[]
  rules?: any
  checkbox?: boolean
  maxHeight?: number
  searchable?: boolean
  searchPlaceholder?: string
  emptyText?: string
  /** Receives search input so callers can also filter options server-side. */
  onSearchChange?: (query: string) => void
  renderTrigger?: (selected: SelectedValue) => React.ReactNode
  onOpenChange?: (open: boolean) => void
  /** Server-side paging: asked for more when the option list is scrolled to its end. */
  onEndReached?: () => void
  hasMore?: boolean
  loadingMore?: boolean
  loadingText?: string
  [key: string]: any
}

export interface LeMultiSelectProps extends LeMultiSelectBaseProps {
  /** Form mode: binds to a LeFormProvider field. Leave out for standalone mode. */
  name?: string
  /** Standalone mode (controlled). */
  values?: string[]
  /** Standalone mode (uncontrolled initial values). */
  defaultValues?: string[]
  /** Standalone mode: change callback. */
  onValuesChange?: (values: string[]) => void
}

interface MultiSelectFieldProps extends LeMultiSelectBaseProps {
  selected: string[]
  onValuesChange: (values: string[]) => void
  error?: { message?: string }
  /** Standalone custom trigger: keep the trigger sized to its content instead of stretching it. */
  compact?: boolean
}

/**
 * Tamagui's Select is single-value only, so multi select is built on Popover
 * (adapted to a Sheet on touch devices) with a toggleable option list.
 */
const MultiSelectField = ({
  label,
  placeholder,
  helperText,
  options,
  checkbox = true,
  maxHeight = 220,
  selected,
  onValuesChange,
  error,
  renderTrigger,
  compact = false,
  onOpenChange,
  onEndReached,
  hasMore = false,
  loadingMore = false,
  loadingText = 'Loading…',
  searchable = true,
  searchPlaceholder = 'Search...',
  emptyText = 'No results',
  onSearchChange,
  ...other
}: MultiSelectFieldProps) => {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const [selectedLabelCache, setSelectedLabelCache] = React.useState<Record<string, string>>({})
  // Keeps the panel the same width as the trigger, like Select.Content does
  const [triggerWidth, setTriggerWidth] = React.useState<number>()
  const sentinelRef = React.useRef<HTMLDivElement | null>(null)

  const handleOpenChange = (next: boolean) => {
    setOpen(next)
    onOpenChange?.(next)
    if (!next) {
      if (query) setQuery('')
      onSearchChange?.('')
    }
  }

  const filteredOptions = React.useMemo(() => {
    if (!searchable || !query) return options
    const normalizedQuery = normalize(query)
    return options.filter((option) => normalize(option.label).includes(normalizedQuery))
  }, [options, onSearchChange, query, searchable])

  const handleSearchChange = (next: string) => {
    setQuery(next)
    onSearchChange?.(next)
  }

  const canLoadMore = !!onEndReached && hasMore

  const triggerLoadMore = React.useCallback(() => {
    if (canLoadMore && !loadingMore) onEndReached?.()
  }, [canLoadMore, loadingMore, onEndReached])

  // The sentinel sits at the end of the scrollable option list. IntersectionObserver
  // accounts for the popover's clipping, so it only fires when the user scrolls near it.
  React.useEffect(() => {
    if (!isWeb || !open || !canLoadMore || typeof IntersectionObserver === 'undefined') return
    const sentinel = sentinelRef.current
    if (!sentinel) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) triggerLoadMore()
      },
      { rootMargin: '200px 0px' }
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
    // A new page changes options.length and moves the sentinel, so re-observe it.
  }, [open, canLoadMore, triggerLoadMore, options.length])

  // Scroll fallback: Tamagui's ScrollView is the scrolling element on web too, so read
  // its DOM metrics directly in case the sentinel cannot be observed.
  const handleScroll = (event: any) => {
    const native = event?.nativeEvent
    let distance: number | undefined
    if (native?.contentSize && native?.layoutMeasurement) {
      distance =
        native.contentSize.height - (native.contentOffset.y + native.layoutMeasurement.height)
    } else {
      const target = event?.currentTarget
      if (target && typeof target.scrollHeight === 'number') {
        distance = target.scrollHeight - target.scrollTop - target.clientHeight
      }
    }
    if (distance != null && distance < 120) triggerLoadMore()
  }

  const renderDisplayValue = (values: string[]) => {
    if (!values.length) return placeholder ?? 'Select...'
    return values
      .map(
        (value) => options.find((item) => item.value === value)?.label ?? selectedLabelCache[value]
      )
      .filter((label): label is string => !!label)
      .join(', ')
  }

  React.useEffect(() => {
    setSelectedLabelCache((current) => {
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

  const toggle = (value: string) => {
    const next = selected.includes(value)
      ? selected.filter((item) => item !== value)
      : [...selected, value]

    onValuesChange(next)
  }

  return (
    <YStack
      width={compact ? 'auto' : '100%'}
      gap="$1"
      onLayout={(event) => setTriggerWidth(event.nativeEvent.layout.width)}
    >
      <LeText label={label} />

      <Popover
        {...other}
        open={open}
        onOpenChange={handleOpenChange}
        placement="bottom-start"
        allowFlip
        stayInFrame
      >
        <Popover.Trigger asChild>
          <XStack
            // Tamagui forwards aria-expanded/aria-haspopup to this element; without an
            // explicit role it is a generic div and those ARIA attributes are invalid.
            role="button"
            {...triggerStyle}
            {...(compact
              ? {
                // Custom trigger: never stretch across the parent, so the tap
                // target matches the visible pill instead of the whole width.
                alignSelf: 'flex-start',
                width: 'auto',
              }
              : null)}
            items="center"
            gap="$2"
            cursor="pointer"
          >
            {renderTrigger ? (
              renderTrigger({ value: selected[0] ?? '', label: renderDisplayValue(selected) })
            ) : (
              <>
                <Text
                  flex={1}
                  numberOfLines={1}
                  color={selected.length ? CONTROL_COLOR : PLACEHOLDER_COLOR}
                >
                  {renderDisplayValue(selected)}
                </Text>
                <ChevronDown
                  size={16}
                  color={PLACEHOLDER_COLOR}
                />
              </>
            )}
          </XStack>
        </Popover.Trigger>

        {/* Native sheet on touch devices */}
        <Adapt
          when="sm"
          platform="touch"
        >
          <Sheet
            modal
            open={open}
            onOpenChange={handleOpenChange}
            dismissOnSnapToBottom
            snapPointsMode="fit"
          >
            <Sheet.Overlay />
            {/*
              No Sheet.ScrollView here: Popover.ScrollView below does the scrolling.
              Two nested ScrollViews would make neither of them scroll.
            */}
            <Sheet.Frame p="$2">
              <Adapt.Contents />
            </Sheet.Frame>
          </Sheet>
        </Adapt>

        {/* `bordered` / `elevate` are not variants here — they leak to the DOM */}
        <Popover.Content
          {...panelStyle}
          animatePosition
          width={isWeb ? 'var(--tamagui-popper-anchor-width)' : triggerWidth}
          minW={220}
          overflow="hidden"
          backgroundColor="$background"
        >
          {searchable && (
            <XStack
              items="center"
              gap="$2"
              borderWidth={1}
              borderColor="$borderColor"
              rounded={8}
              px="$3"
              mx="$1"
              mt="$1"
            >
              <Search
                size={16}
                color={PLACEHOLDER_COLOR}
              />
              <Input
                flex={1}
                value={query}
                onChangeText={handleSearchChange}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
                borderWidth={0}
                bg="transparent"
                color="$color8"
                placeholderTextColor="$color9"
                px={0}
                focusStyle={{ borderWidth: 0, outlineWidth: 0 }}
              />
            </XStack>
          )}
          {/*
            The height cap lives on the ScrollView itself, not on Content.
            With the cap on Content + overflow hidden, the ScrollView grew to its
            full content height, got clipped, and had nothing left to scroll.
          */}
          <Popover.ScrollView
            maxH={isWeb ? maxHeight : NATIVE_LIST_MAX_HEIGHT}
            nestedScrollEnabled
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator
            scrollEventThrottle={16}
            onScroll={handleScroll}
          >
            <YStack width="100%">
              {filteredOptions.map((option) => {
                const isSelected = selected.includes(option.value)
                return (
                  <XStack
                    {...optionStyle}
                    key={option.value}
                    onPress={() => toggle(option.value)}
                  >
                    {checkbox && (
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
                      color="$color"
                    >
                      {option.label}
                    </Text>
                    {!checkbox && isSelected && <Check size={16} />}
                  </XStack>
                )
              })}

              {!filteredOptions.length && !loadingMore && (
                <Text
                  px="$3"
                  py="$2"
                  color={PLACEHOLDER_COLOR}
                >
                  {emptyText}
                </Text>
              )}

              {loadingMore && (
                <XStack
                  px="$3"
                  py="$2"
                >
                  <Text color="$gray10">{loadingText}</Text>
                </XStack>
              )}
              {canLoadMore && (
                <YStack
                  ref={sentinelRef as any}
                  height={1}
                  width="100%"
                />
              )}
            </YStack>
          </Popover.ScrollView>
        </Popover.Content>
      </Popover>

      {(!!error || helperText) && (
        <Text
          fontSize={12}
          color={error ? '$red10' : '$gray10'}
        >
          {error ? error.message : helperText}
        </Text>
      )}
    </YStack>
  )
}

export const LeMultiSelect = ({
  name,
  values,
  defaultValues,
  onValuesChange,
  ...fieldProps
}: LeMultiSelectProps) => {
  const formContext: { control?: any } | null = (useFormContext() as any) ?? null

  const compact = !(name && formContext?.control) && !!fieldProps.renderTrigger

  if (name && formContext?.control) {
    return (
      <Controller
        name={name}
        control={formContext.control}
        rules={fieldProps.rules}
        render={({ field, fieldState: { error } }) => {
          // The form value may arrive as undefined or a single value
          const selected: string[] = Array.isArray(field.value)
            ? field.value
            : field.value != null && field.value !== ''
              ? [field.value]
              : []

          return (
            <MultiSelectField
              {...fieldProps}
              compact={compact}
              selected={selected}
              error={error}
              onValuesChange={(next) => field.onChange(next)}
            />
          )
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

  return (
    <MultiSelectField
      {...fieldProps}
      compact={compact}
      selected={current}
      onValuesChange={handleChange}
    />
  )
}
