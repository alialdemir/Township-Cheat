'use client'

import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { LeSelect, type LeSelectProps } from '../LeSelect'
import { ActiveStatus } from '@my/core/src/type'

type LeStatusSelectProps = Omit<LeSelectProps, 'options' | 'name' | 'label' | 'placeholder'>

export const LeStatusSelect = (props: LeStatusSelectProps) => {
  const { t } = useTranslation()

  const options = useMemo(
    () => [
      { label: t('form.active'), value: ActiveStatus.Active },
      { label: t('form.inactive'), value: ActiveStatus.Inactive },
    ],
    [t]
  )

  return (
    <LeSelect
      {...props}
      name="status"
      label={t('form.status')}
      placeholder={t('form.selectStatus')}
      options={options}
    />
  )
}
