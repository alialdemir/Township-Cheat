'use client'

import { useMemo } from 'react'
import { Text, View } from '@tamagui/tailwind'
import { useTranslation } from '@repo/ui'

export type ComingSoonScreenProps = {
  moduleKey?: string
  plannedOrder?: number
  onGoHome?: () => void
  onGoDepot?: () => void
}

export function ComingSoonScreen({
  moduleKey,
  plannedOrder,
  onGoHome,
  onGoDepot,
}: ComingSoonScreenProps) {
  const { t } = useTranslation()

  const moduleTitle = useMemo(() => {
    if (!moduleKey) return t('comingSoon.title')
    return t(moduleKey)
  }, [moduleKey, t])

  return (
    <View className="flex-1 bg-light-surface dark:bg-dark-surface">
      <View className="flex-1 items-center justify-center px-gutter-md py-section">
        <View className="w-full max-w-[760px] gap-gutter-lg">
          <View className="items-center gap-gutter-md">
            <View className="self-center rounded-full border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
              <Text className="font-label text-label-sm font-semibold text-light-primary dark:text-dark-primary">
                {t('common.comingSoon')}
              </Text>
            </View>

            <Text className="text-center font-headline text-display-lg-mobile font-bold tracking-[-0.5px] text-light-on-surface dark:text-dark-on-surface md:text-display-lg">
              {moduleTitle}
            </Text>

            <Text className="max-w-[620px] text-center font-body text-body-lg leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t('comingSoon.description')}
            </Text>
          </View>

          <View className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-lg dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
            <View className="gap-gutter-md">
              <View className="gap-gutter-xs">
                <Text className="font-label text-label-sm font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t('comingSoon.plannedModule')}
                </Text>
                <Text className="font-title text-title-lg font-bold text-light-on-surface dark:text-dark-on-surface">
                  {moduleTitle}
                </Text>
                {typeof plannedOrder === 'number' ? (
                  <Text className="font-mono text-[14px] leading-5 font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    #{plannedOrder}
                  </Text>
                ) : null}
              </View>

              <View className="h-px w-full bg-light-outline-variant dark:bg-dark-outline-variant" />

              <View className="flex-row flex-wrap gap-gutter-md">
                <View
                  onPress={onGoHome}
                  className="min-w-[180px] flex-1 items-center justify-center rounded-full bg-light-primary px-gutter-lg py-gutter-md"
                >
                  <Text className="font-label text-label-lg font-semibold text-light-on-primary">
                    {t('comingSoon.backHome')}
                  </Text>
                </View>

                <View
                  onPress={onGoDepot}
                  className="min-w-[180px] flex-1 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-low px-gutter-lg py-gutter-md dark:border-dark-outline-variant dark:bg-dark-surface-container"
                >
                  <Text className="font-label text-label-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {t('comingSoon.goDepot')}
                  </Text>
                </View>
              </View>

              <View className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md dark:border-dark-outline-variant dark:bg-dark-surface-container">
                <Text className="font-body text-body-md leading-5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t('depot.gameMustBeClosed')}
                </Text>
              </View>
            </View>
          </View>

          <Text className="text-center font-body text-label-sm text-light-outline dark:text-dark-outline">
            Township Market
          </Text>
        </View>
      </View>
    </View>
  )
}
