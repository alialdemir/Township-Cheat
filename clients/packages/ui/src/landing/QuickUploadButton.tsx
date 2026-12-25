'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Text, YStack } from 'tamagui'
import { BrandButton } from '@my/ui'

type UploadStatus = 'idle' | 'uploading' | 'success' | 'error'

export const QuickUploadButton = async ({
  label = 'Zaten biliyorum: XML yükle',
  tone = 'outline',
  isBackendEnabled,
  loginWithGameFile,
  readFileAsText,
  saveSession,
}: {
  label?: string
  tone?: 'primary' | 'outline'
  isBackendEnabled: () => {}
  loginWithGameFile: (file: File) => {}
  readFileAsText: (file: File) => {}
  saveSession: (session: {
    townTag: string
    townName: string
    level: number
    fileNames: string[]
    connectedAt: string
  }) => {}
}) => {
  const [status, setStatus] = useState<UploadStatus>('idle')
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const onPick = async (selected: File) => {
    if (!selected.name.toLowerCase().endsWith('.xml')) {
      setStatus('error')
      return
    }
    setStatus('uploading')
    try {
      if (isBackendEnabled()) {
        const session = await loginWithGameFile(selected)
        saveSession({
          townTag: session.user.cityId,
          townName: session.user.townName,
          level: 1,
          fileNames: [selected.name],
          connectedAt: new Date().toISOString(),
        })
      } else {
        const localRead = await readFileAsText(selected)
        if (!localRead.content.trim()) throw new Error('Boş dosya')
        const body = new FormData()
        body.append('files', selected)
        body.append('platform', 'browser')
        body.append('fileMeta', JSON.stringify({ name: localRead.name, size: localRead.size }))
        const response = await fetch('/api/connect', { method: 'POST', body })
        const data = await response.json()
        if (!response.ok || !data?.ok) throw new Error(data?.error || 'Dosya doğrulanamadı.')
        saveSession(data.session)
      }
      router.push('/store')
    } catch {
      setStatus('error')
    }
  }

  return (
    <YStack gap="$2">
      <input
        ref={inputRef}
        type="file"
        accept=".xml,application/xml,text/xml"
        style={{ display: 'none' }}
        onChange={(event) => {
          const selected = event.target.files?.[0]
          event.target.value = ''
          if (selected) void onPick(selected)
        }}
      />
      <BrandButton
        label={status === 'uploading' ? 'Dosyanız kontrol ediliyor...' : label}
        tone={tone}
        size="$5"
        disabled={status === 'uploading'}
        onPress={() => inputRef.current?.click()}
      />
      {status === 'error' ? (
        <Text color="$red10" fontSize="$2" fontWeight="700">
          Dosya doğrulanamadı. Lütfen geçerli bir GameInfo.xml seçin.
        </Text>
      ) : null}
    </YStack>
  )
}
