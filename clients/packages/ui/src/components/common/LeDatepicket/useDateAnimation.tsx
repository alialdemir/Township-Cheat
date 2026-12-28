import { useDatePickerContext } from '@rehookify/datepicker'
import { useCallback, useEffect, useMemo, useState } from 'react'

type ListenTo = 'year' | 'month' | 'years'

export function useDateAnimation({ listenTo }: { listenTo: ListenTo }) {
  const {
    data: { years, calendars },
  } = useDatePickerContext()

  const calendar = calendars[0]

  const yearsSum = useMemo(() => years.reduce((acc, { year }) => acc + year, 0), [years])

  const [currentMonth, setCurrentMonth] = useState<string | null>(null)
  const [currentYear, setCurrentYear] = useState<string | null>(null)
  const [currentYearsSum, setCurrentYearsSum] = useState<number | null>(null)

  useEffect(() => {
    if (listenTo !== 'years') return

    setCurrentYearsSum((prev) => (prev === yearsSum ? prev : yearsSum))
  }, [listenTo, yearsSum])

  useEffect(() => {
    if (listenTo !== 'month') return

    setCurrentMonth((prev) => (prev === calendar?.month ? prev : (calendar?.month ?? null)))
  }, [listenTo, calendar?.month])

  useEffect(() => {
    if (listenTo !== 'year') return

    setCurrentYear((prev) => (prev === calendar?.year ? prev : (calendar?.year ?? null)))
  }, [listenTo, calendar?.year])

  const prevNextAnimation = useCallback(() => {
    switch (listenTo) {
      case 'years': {
        if (currentYearsSum === null) {
          return { enterStyle: { opacity: 0 } }
        }

        const isPrevious = yearsSum < currentYearsSum

        return {
          enterStyle: { opacity: 0, x: isPrevious ? -15 : 15 },
          exitStyle: { opacity: 0, x: isPrevious ? -15 : 15 },
        }
      }

      case 'month': {
        if (currentMonth === null) {
          return { enterStyle: { opacity: 0 } }
        }

        if (currentMonth === 'December' && calendar?.month === 'January') {
          return {
            enterStyle: { opacity: 0, x: 15 },
            exitStyle: { opacity: 0, x: 15 },
          }
        }

        if (currentMonth === 'January' && calendar?.month === 'December') {
          return {
            enterStyle: { opacity: 0, x: -15 },
            exitStyle: { opacity: 0, x: -15 },
          }
        }

        const newDate = new Date(`${calendar?.month} 1, ${calendar?.year}`)
        const previousDate = new Date(`${currentMonth} 1, ${calendar?.year}`)
        const isPrevious = newDate < previousDate

        return {
          enterStyle: { opacity: 0, x: isPrevious ? -15 : 15 },
          exitStyle: { opacity: 0, x: isPrevious ? -15 : 15 },
        }
      }

      case 'year': {
        if (currentYear === null) {
          return { enterStyle: { opacity: 0 } }
        }

        const newDate = new Date(`${calendar?.month} 1, ${calendar?.year}`)
        const previousDate = new Date(`${calendar?.month} 1, ${currentYear}`)
        const isPrevious = newDate < previousDate

        return {
          enterStyle: { opacity: 0, x: isPrevious ? -15 : 15 },
          exitStyle: { opacity: 0, x: isPrevious ? -15 : 15 },
        }
      }
    }
  }, [
    listenTo,
    calendar?.month,
    calendar?.year,
    currentMonth,
    currentYear,
    currentYearsSum,
    yearsSum,
  ])

  return {
    prevNextAnimation,
    prevNextAnimationKey: listenTo === 'years' ? yearsSum : (calendar || [])[listenTo],
  }
}
