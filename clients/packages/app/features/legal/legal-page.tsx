'use client'

import { type ReactNode } from 'react'
import { H2, H3, Paragraph, ScrollView, Separator, Text, XStack, YStack } from '@my/ui'
import { SiteFooter } from '../site-footer'

type LegalSection = {
  title: string
  body: string[]
}

export function LegalPage({
  title,
  updatedAt,
  intro,
  sections,
}: {
  title: string
  updatedAt: string
  intro: string
  sections: LegalSection[]
}) {
  return (
    <YStack flex={1} bg="$background" minHeight="100vh">
      <ScrollView flex={1} contentContainerStyle={{ flexGrow: 1 }}>
        <YStack flex={1}>
          <YStack bg="$color2" borderBottomWidth={1} borderBottomColor="$color5">
            <YStack maxWidth={980} width="100%" alignSelf="center" px="$4" py="$6" gap="$2" $sm={{ px: '$6', py: '$7' }}>
              <Text fontSize={12} fontWeight="700" color="$green10" letterSpacing={0.5}>
                YASAL BİLGİLENDİRME
              </Text>
              <H2 fontFamily="$heading" size="$9" color="$color12">
                {title}
              </H2>
              <Paragraph color="$color11" maxWidth={760}>
                {intro}
              </Paragraph>
              <Text fontSize={12} color="$color10">Son güncelleme: {updatedAt}</Text>
            </YStack>
          </YStack>

          <YStack maxWidth={980} width="100%" alignSelf="center" px="$4" py="$6" gap="$4" $sm={{ px: '$6' }}>
            <YStack bg="$background" borderWidth={1} borderColor="$color5" borderRadius="$6" p="$4" gap="$4" $sm={{ p: '$5' }}>
              {sections.map((section, index) => (
                <YStack key={section.title} gap="$2">
                  <H3 fontFamily="$heading" size="$6" color="$color12">
                    {section.title}
                  </H3>
                  {section.body.map((p, i) => (
                    <Paragraph key={i} color="$color11" lineHeight={24}>
                      {p}
                    </Paragraph>
                  ))}
                  {index < sections.length - 1 ? <Separator borderColor="$color5" /> : null}
                </YStack>
              ))}
            </YStack>
            <XStack bg="$color2" borderWidth={1} borderColor="$color5" borderRadius="$5" p="$4">
              <Text fontSize={13} color="$color10">
                Bu metinler bilgilendirme amacıyla hazırlanmış genel şablonlardır. Yayına almadan önce faaliyet
                modelinize ve mevzuata uygun şekilde avukatınız tarafından gözden geçirilmelidir.
              </Text>
            </XStack>
          </YStack>

          <YStack flex={1} />
          <SiteFooter />
        </YStack>
      </ScrollView>
    </YStack>
  )
}

export function LegalLinkPage(props: { title: string; children: ReactNode }) {
  return <>{props.children}</>
}
