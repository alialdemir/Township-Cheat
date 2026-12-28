'use client'

import React, { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import * as Yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { YStack, XStack, Card, Text, Button, Spinner } from 'tamagui'
import { LeFormProvider } from './LeFormProvider'

type Props = {
  children: React.ReactNode
  onSubmit?: (values: any) => Promise<void> | void
  buttonText: string
  schema: any
  isEdit: boolean
  defaultValues: object | undefined
  model: object | undefined
}

export const LeFormContainer = ({
  children,
  onSubmit,
  buttonText,
  schema,
  isEdit,
  defaultValues,
  model,
}: Props) => {
  const newSchema = useMemo(
    () => (schema && typeof schema.validate === 'function' ? schema : Yup.object().shape(schema)),
    [schema]
  )

  const newDefaultValues = useMemo(() => defaultValues, [defaultValues, model])

  const methods = useForm({
    resolver: yupResolver(newSchema),
    defaultValues: newDefaultValues,
  })

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = methods

  const values = watch()

  useEffect(() => {
    reset(newDefaultValues)
  }, [isEdit, model])

  const handleOnSubmit = () => (onSubmit ? onSubmit(values) : undefined)

  // Bu değişkeni senin mantığına göre ayarla

  return (
    <XStack
      flexWrap="wrap"
      gap="$3"
      width="100%"
    >
      {/* Form Section */}
      <YStack
        flex={1}
        gap="$3"
      >
        <LeFormProvider
          methods={methods}
          onSubmit={handleSubmit(handleOnSubmit)}
        >
          <Card
            padding="$3"
            borderRadius="$4"
            elevation="$2"
          >
            <YStack
              gap="$3"
              width="100%"
              flexWrap="wrap"
              flexDirection="row"
              justifyContent="space-between"
            >
              {children}
            </YStack>

            <XStack
              justifyContent="flex-end"
              marginTop="$3"
            >
              <Button
                onPress={handleSubmit(handleOnSubmit)}
                disabled={isSubmitting}
                icon={isSubmitting ? <Spinner size="$2" /> : (null as any)}
              >
                {buttonText}
              </Button>
            </XStack>
          </Card>
        </LeFormProvider>
      </YStack>
    </XStack>
  )
}
