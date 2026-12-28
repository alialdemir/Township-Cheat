import {
  useDatePickerContext,
  type DatePickerProviderProps,
  type DPDay,
} from '@rehookify/datepicker'

import { useMemo, useState, forwardRef } from 'react'
import { Core } from '@my/ui'
import { useTranslation } from 'react-i18next'
import {
  AnimatePresence,
  Button,
  H3,
  Theme,
  View,
  Text,
  XStack,
  YStack,
  useTheme,
  useThemeName,
} from 'tamagui'
import { Controller, useFormContext } from 'react-hook-form'

import {
  CalendarHeader,
  DatePicker,
  DatePickerInput,
  HeaderTypeProvider,
  MonthPicker,
  swapOnClick,
  useHeaderType,
  WeekView,
  YearPicker,
  YearRangeSlider,
  type HeaderType,
} from './dateParts'
import { useDateAnimation } from './useDateAnimation'

function DateHeader() {
  const { t } = useTranslation()
  const {
    data: { calendars },
    propGetters: { subtractOffset },
  } = useDatePickerContext()
  const { type: header, setHeader } = useHeaderType()
  const { year, month } = (calendars || [])[0] || { year: '', month: '' }

  if (header === 'year') {
    return <YearRangeSlider />
  }

  if (header === 'month') {
    return (
      <H3
        size="$7"
        self="center"
      >
        {t('form.selectMonth')}
      </H3>
    )
  }
  return (
    <View
      flexDirection="row"
      width="100%"
      items="center"
      justify="space-between"
    >
      <Button
        circular
        size="$4"
        {...swapOnClick(subtractOffset({ months: 1 }))}
      >
        <Button.Icon scaleIcon={1.5}>
          <Core.Icon name="chevron-left" />
        </Button.Icon>
      </Button>

      <CalendarHeader
        year={year}
        month={month}
        setHeader={setHeader}
      />

      <Button
        circular
        size="$4"
        {...swapOnClick(subtractOffset({ months: -1 }))}
      >
        <Button.Icon scaleIcon={1.5}>
          <Core.Icon name="chevron-right" />
        </Button.Icon>
      </Button>
    </View>
  )
}

function DayPicker() {
  const {
    data: { calendars, weekDays },
    propGetters: { dayButton },
  } = useDatePickerContext()

  const { days } = (calendars || [])[0] || { days: [] }

  const { prevNextAnimation, prevNextAnimationKey } = useDateAnimation({
    listenTo: 'month',
  })

  // divide days array into sub arrays that each has 7 days, for better stylings
  const subDays: DPDay[][] = useMemo(
    () =>
      days.reduce<DPDay[][]>((acc, day, i) => {
        if (i % 7 === 0) {
          acc.push([])
        }
        acc[acc.length - 1]?.push(day)
        return acc
      }, []),
    [days]
  )

  return (
    <AnimatePresence key={prevNextAnimationKey}>
      <View
        width="100%"
        gap="$4"
        transition="medium"
        {...prevNextAnimation()}
      >
        <WeekView weekDays={weekDays} />

        <View
          flexDirection="column"
          gap="$2"
          items="center"
          justify="center"
          width="100%"
        >
          {subDays.map((days) => {
            return (
              <View
                justify="space-between"
                items="center"
                flexDirection="row"
                key={days[0]?.$date.toString()}
                gap="$1"
                flex={1}
                flexBasis="auto"
                width="100%"
              >
                {days.map((d) => (
                  <Button
                    key={d.$date.toString()}
                    chromeless
                    circular
                    p={0}
                    {...swapOnClick(dayButton(d))}
                    bg={d.selected ? '$background' : 'transparent'}
                    theme={d.selected ? 'accent' : undefined}
                    disabled={!d.inCurrentMonth}
                  >
                    <Button.Text
                      fontWeight="500"
                      fontSize="$4"
                      color={d.selected ? '$color12' : d.inCurrentMonth ? '$color11' : '$color6'}
                    >
                      {d.day}
                    </Button.Text>
                  </Button>
                ))}
              </View>
            )
          })}
        </View>
      </View>
    </AnimatePresence>
  )
}

function DatePickerBody({ config }: { config: DatePickerProviderProps['config'] }) {
  const [header, setHeader] = useState<HeaderType>('day')

  return (
    <HeaderTypeProvider
      config={config}
      type={header}
      setHeader={setHeader}
    >
      <View
        flexDirection="column"
        items="center"
        gap="$4"
        width="100%"
        p="$4"
        // $gtMd={{ p: '$2' }}
      >
        <DateHeader />
        {header === 'month' && <MonthPicker onChange={() => setHeader('day')} />}
        {header === 'year' && <YearPicker onChange={() => setHeader('day')} />}
        {header === 'day' && <DayPicker />}
      </View>
    </HeaderTypeProvider>
  )
}

/** The form value is a plain `YYYY-MM-DD` day, so it is built from local parts, never from `toISOString()`. */
const formatDateValue = (date: Date) => {
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')

  return `${date.getFullYear()}-${month}-${day}`
}

const parseDateValue = (value: unknown): Date[] => {
  if (value instanceof Date) return [value]
  if (typeof value !== 'string' || !value) return []

  const [year, month, day] = value.slice(0, 10).split('-').map(Number)

  if (!year || !month || !day) return []

  const parsed = new Date(year, month - 1, day)

  return Number.isNaN(parsed.getTime()) ? [] : [parsed]
}

type Props = {
  name: string
  placeholder?: string
  helperText?: string
  secureTextEntry?: boolean
  label?: string
  suffix?: string
  rules?: any
  onSubmitEditing?: () => void
  returnKeyType?: 'go' | 'next' | 'done' | 'search' | 'send'
  autoComplete?: string
  nextFieldName?: string
  [key: string]: any
}

export const LeDatepicket = forwardRef<any, Props>(
  (
    {
      name,
      helperText,
      rules,
      secureTextEntry,
      label,
      suffix,
      onSubmitEditing,
      returnKeyType,
      autoComplete,
      nextFieldName,
      ...other
    },
    ref
  ) => {
    const {
      control,
      formState: { errors },
      setFocus,
    } = useFormContext()
    const { t } = useTranslation()
    const [showPassword, setShowPassword] = useState(false)
    const fieldError = errors[name]?.message
    const [open, setOpen] = useState(false)
    // The picker panel is portaled by Tamagui. Native portals don't inherit the
    // active <Theme>, so tokens on the panel itself would fall back to the light
    // provider default even when the app is dark. Resolve them here, while we
    // are still inside the themed tree, and hand concrete colours to the portal.
    const theme = useTheme()
    const themeName = useThemeName()

    return (
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => {
          // The picker is fully controlled by the form value, so a pick has to go through onChange
          const selectedDates = parseDateValue(field.value)

          const config: DatePickerProviderProps['config'] = {
            selectedDates,
            onDatesChange: (dates: Date[]) => {
              field.onChange(dates[0] ? formatDateValue(dates[0]) : '')
              setOpen(false)
            },
            calendar: {
              startDay: 1,
            },
          }

          return (
            <YStack width="100%">
              {label && (
                <Text
                  fontSize={11}
                  fontWeight="700"
                  color="$white"
                  textTransform="uppercase"
                  letterSpacing={0.8}
                  mb="$2"
                >
                  {label}
                </Text>
              )}
              <XStack
                width="100%"
                borderWidth={1}
                rounded={8}
                borderColor={fieldError ? '$red8' : '$borderColor'}
                items="center"
                overflow="hidden"
              >
                <DatePicker
                  keepChildrenMounted
                  open={open}
                  onOpenChange={setOpen}
                  config={config}
                >
                  <DatePicker.Trigger asChild>
                    <DatePickerInput
                      placeholder={other.placeholder ?? t('form.selectDate')}
                      value={selectedDates[0] ? formatDateValue(selectedDates[0]) : ''}
                      onReset={() => field.onChange('')}
                      onButtonPress={() => setOpen(true)}
                      width="auto"
                    />
                  </DatePicker.Trigger>

                  <DatePicker.Content
                    backgroundColor={theme.background.get() as any}
                    borderColor={theme.borderColor.get() as any}
                  >
                    <DatePicker.Content.Arrow borderColor={theme.borderColor.get() as any} />
                    {/* Re-apply the active theme inside the portal so every calendar
                        token (day/month text, accent selection, etc.) follows it. */}
                    {themeName ? (
                      <Theme name={themeName}>
                        <DatePickerBody config={config} />
                      </Theme>
                    ) : (
                      <DatePickerBody config={config} />
                    )}
                  </DatePicker.Content>
                </DatePicker>
                {suffix && (
                  <YStack
                    bg="$background"
                    pt={10}
                    pb={10}
                    pr={12}
                    borderLeftWidth={1}
                    borderLeftColor="$borderColor"
                  >
                    <Text
                      fontSize={13}
                      color="$gray9"
                      pl={8}
                    >
                      {suffix}
                    </Text>
                  </YStack>
                )}
                {secureTextEntry && (
                  <XStack
                    px={10}
                    onPress={() => setShowPassword((prev) => !prev)}
                    cursor="pointer"
                    items="center"
                    justify="center"
                  >
                    {showPassword ? (
                      <Core.Icon
                        name="eye-off"
                        size={18}
                        color="$gray9"
                      />
                    ) : (
                      <Core.Icon
                        name="eye"
                        size={18}
                        color="$gray9"
                      />
                    )}
                  </XStack>
                )}
              </XStack>
              {fieldError ? (
                <Text
                  color="$red10"
                  fontSize={12}
                >
                  {fieldError}
                </Text>
              ) : (
                helperText && (
                  <Text
                    color="$gray10"
                    fontSize={12}
                  >
                    {helperText}
                  </Text>
                )
              )}
            </YStack>
          )
        }}
      />
    )
  }
)
