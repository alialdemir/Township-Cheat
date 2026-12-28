'use client'

import { memo } from 'react'
import { Text, YStack } from 'tamagui'
import { useTranslation } from 'react-i18next'
import { LeLoader } from './LeLoader'
import { Core } from '@my/ui'

interface LeAccessGuardProps {
  /** Whether the signed in user may see this screen. */
  allowed: boolean
  /** While the permission is still being resolved, neither the screen nor the error is shown. */
  isLoading?: boolean
  title?: string
  description?: string
  children: React.ReactNode
}

/**
 * Hiding a menu item is not access control: a typed URL still reaches the screen. Screens that
 * are not for everyone wrap their content in this.
 *
 * It takes a boolean rather than a role list, because the rule that matters here is
 * "is an administrator of the active organization", which lives in the database and not in the
 * token — see `useOrganizationPermissions`.
 */
export const LeAccessGuard = memo(
  ({ allowed, isLoading = false, title, description, children }: LeAccessGuardProps) => {
    const { t } = useTranslation()
    const resolvedTitle = title ?? t('dashboard.accessDenied.title')
    const resolvedDescription = description ?? t('dashboard.accessDenied.subtitle')

    if (isLoading) {
      return (
        <YStack
          flex={1}
          py="$8"
          items="center"
          justify="center"
        >
          <LeLoader size="md" />
        </YStack>
      )
    }

    if (!allowed) {
      return (
        <YStack
          flex={1}
          py="$8"
          px="$4"
          gap="$2"
          items="center"
          justify="center"
        >
          <Core.Icon
            name="shield-off"
            size={32}
            color="$color10"
          />
          <Text
            fontSize={16}
            fontWeight="700"
            color="$color12"
          >
            {resolvedTitle}
          </Text>
          <Text
            fontSize={14}
            color="$color10"
            textAlign="center"
          >
            {resolvedDescription}
          </Text>
        </YStack>
      )
    }

    return <>{children}</>
  }
)

LeAccessGuard.displayName = 'LeAccessGuard'
