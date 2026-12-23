'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { SiteFooter } from '../site-footer'
import {
  Anchor,
  Button,
  Circle,
  H1,
  Paragraph,
  ScrollView,
  Separator,
  Spinner,
  Text,
  XStack,
  YStack,
} from '@my/ui'
import {
  Banknote,
  CheckCircle2,
  Coins,
  FileUp,
  Link2,
  Sparkles,
  Star,
  Upload,
  Users,
  X,
} from '@tamagui/lucide-icons'
import { fetchCatalog, readFileAsText, saveSession, type Catalog } from '../../lib/catalog'

const iconByCategory: Record<string, any> = {
  gold: Coins,
  tcash: Banknote,
  population: Users,
  xp: Star,
  joker: Sparkles,
}

type Props = {
  onConnected: () => void
}

export function ConnectScreen({ onConnected }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [catalog, setCatalog] = useState<Catalog | null>(null)
  const [files, setFiles] = useState<File[]>([])
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<string>('')

  useEffect(() => {
    let mounted = true
    fetchCatalog()
      .then((data) => {
        if (mounted) setCatalog(data)
      })
      .catch((e: unknown) => {
        if (mounted) setError(e instanceof Error ? e.message : 'Katalog yüklenemedi')
      })
    return () => {
      mounted = false
    }
  }, [])

  const accept = useMemo(
    () => (catalog?.login.acceptedExtensions || ['.xml']).join(','),
    [catalog]
  )

  const onPick = () => inputRef.current?.click()

  const onFilesSelected = (list: FileList | null) => {
    if (!list) return
    const allowed = (catalog?.login.acceptedExtensions || ['.xml']).map((ext) => ext.toLowerCase())
    const next = Array.from(list).filter((f) =>
      allowed.some((ext) => f.name.toLowerCase().endsWith(ext))
    )
    if (next.length === 0) {
      setError('Sadece .xml dosyaları seçilebilir.')
      return
    }
    setFiles((prev) => {
      const merged = [...prev]
      for (const f of next) {
        if (!merged.some((m) => m.name === f.name && m.size === f.size)) merged.push(f)
      }
      const max = catalog?.login.maxFiles ?? 5
      return merged.slice(0, max)
    })
    setError(null)
  }

  const removeFile = (name: string) => {
    setFiles((prev) => prev.filter((f) => f.name !== name))
  }

  const handleConnect = async () => {
    if (!catalog) return
    if (files.length === 0) {
      setError('Devam etmek için en az bir hesap dosyası seç.')
      return
    }
    setBusy(true)
    setError(null)
    try {
      setStatus('Dosyalar okunuyor...')
      // Read locally first (as requested) so we actually inspect selected files.
      const localReads = await Promise.all(files.map((f) => readFileAsText(f)))
      const nonEmpty = localReads.filter((f) => f.content.trim().length > 0)
      if (nonEmpty.length === 0) {
        throw new Error('Seçilen dosyalar boş görünüyor. Lütfen geçerli hesap dosyalarını seç.')
      }

      setStatus('Doğrulama isteği gönderiliyor...')
      const form = new FormData()
      for (const file of files) form.append('files', file)
      form.append('fileMeta', JSON.stringify(localReads.map(({ name, size }) => ({ name, size }))))

      const res = await fetch('/api/connect', { method: 'POST', body: form })
      const data = await res.json()
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Bağlantı doğrulanamadı.')
      }

      saveSession(data.session)
      setStatus('Bağlandı! Yönlendiriliyorsunuz...')
      onConnected()
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Bağlantı sırasında bir hata oluştu.')
      setStatus('')
    } finally {
      setBusy(false)
    }
  }

  return (
    <YStack flex={1} bg="$background">
      <ScrollView flex={1} contentContainerStyle={{ flexGrow: 1 }}>
        <YStack flex={1} minHeight="100vh" px="$4" py="$6" $sm={{ px: '$8', py: '$8' }}>
          <YStack width="100%" maxWidth={760} alignSelf="center" gap="$5" flex={1} justify="center">
            <XStack items="center" gap="$3">
              <YStack
                width={52}
                height={52}
                borderRadius="$5"
                bg="$green9"
                items="center"
                justify="center"
                shadowColor="$shadowColor"
                shadowOpacity={0.12}
                shadowRadius={8}
                shadowOffset={{ width: 0, height: 2 }}
              >
                <Text fontSize={24} color="white">🏡</Text>
              </YStack>
              <YStack gap="$1">
                <XStack items="center" gap="$2" flexWrap="wrap">
                  <H1 fontFamily="$heading" size="$9" color="$green10" letterSpacing={-0.5}>
                    {catalog?.brand.name ?? 'Kasaba Pazarı'}
                  </H1>
                  <XStack
                    px="$2"
                    py="$1"
                    borderRadius="$10"
                    bg="$color4"
                    borderWidth={1}
                    borderColor="$color5"
                  >
                    <Text fontSize={11} fontWeight="700" color="$color11" letterSpacing={0.4}>
                      {catalog?.brand.game ?? 'TOWNSHIP'}
                    </Text>
                  </XStack>
                </XStack>
                <Paragraph size="$3" color="$color11">
                  {catalog?.brand.tagline ?? 'Kasabanı bağla, kaynaklarını yönet.'}
                </Paragraph>
              </YStack>
            </XStack>

            <YStack
              bg="$color1"
              borderWidth={1}
              borderColor="$color5"
              borderRadius="$8"
              p="$5"
              gap="$5"
              shadowColor="$shadowColor"
              shadowOpacity={0.06}
              shadowRadius={14}
              shadowOffset={{ width: 0, height: 4 }}
              $sm={{ p: '$6' }}
            >
              <YStack gap="$3" items="center">
                <YStack
                  width={76}
                  height={76}
                  borderRadius="$6"
                  bg="$green9"
                  items="center"
                  justify="center"
                >
                  <Text fontSize={38}>🌿</Text>
                </YStack>
                <XStack px="$3" py="$1.5" borderRadius="$10" bg="$color4">
                  <Text fontSize={12} fontWeight="700" color="$green10" letterSpacing={0.3}>
                    {catalog?.brand.name?.toUpperCase() ?? 'KASABA PAZARI'}
                  </Text>
                </XStack>
                <YStack gap="$2" items="center" maxWidth={520}>
                  <H1 fontFamily="$heading" size="$9" color="$green10" text="center" letterSpacing={-0.4}>
                    {catalog?.brand.connectTitle ?? "Township'e Bağlan"}
                  </H1>
                  <Paragraph size="$4" color="$color11" text="center" lineHeight={24}>
                    {catalog?.brand.connectDescription ??
                      'Hesap dosyalarını seçerek bağlan. Kullanıcı adı veya şifre gerekmez.'}
                  </Paragraph>
                </YStack>
              </YStack>

              <XStack flexWrap="wrap" justify="center" gap="$2">
                {(catalog?.categories ?? []).map((cat) => {
                  const Icon = iconByCategory[cat.id] ?? Coins
                  return (
                    <XStack
                      key={cat.id}
                      items="center"
                      gap="$1.5"
                      px="$3"
                      py="$2"
                      borderRadius="$10"
                      bg="$color3"
                      borderWidth={1}
                      borderColor="$color5"
                    >
                      <Icon size={14} color="$color11" />
                      <Text fontSize={12} fontWeight="700" color="$color11">
                        {cat.name}
                      </Text>
                    </XStack>
                  )
                })}
              </XStack>

              <Separator />

              <YStack gap="$3">
                <XStack justify="space-between" items="center" gap="$2" flexWrap="wrap">
                  <YStack gap="$1" flex={1}>
                    <Text fontFamily="$body" fontSize={15} fontWeight="700" color="$color12">
                      Hesap dosyalarını seç
                    </Text>
                    <Paragraph size="$2" color="$color10">
                      {catalog?.login.helperText ??
                        'En az 1 dosya seç. Seçilen dosyalar okunup doğrulama isteği gönderilir.'}
                    </Paragraph>
                  </YStack>
                  <Text fontSize={12} color="$color10">
                    {files.length}/{catalog?.login.maxFiles ?? 5}
                  </Text>
                </XStack>

                <input
                  ref={inputRef}
                  type="file"
                  multiple
                  accept={accept}
                  onChange={(e) => onFilesSelected(e.target.files)}
                  style={{ display: 'none' }}
                />

                <YStack
                  borderWidth={1}
                  borderColor="$color5"
                  borderStyle="dashed"
                  borderRadius="$6"
                  bg="$background"
                  p="$4"
                  gap="$3"
                  pressStyle={{ bg: '$color2', borderColor: '$green8' }}
                  onPress={onPick}
                  cursor="pointer"
                >
                  <XStack items="center" gap="$3">
                    <Circle size={44} bg="$color4" borderWidth={1} borderColor="$color5">
                      <Upload size={20} color="$green10" />
                    </Circle>
                    <YStack flex={1} gap="$1">
                      <Text fontSize={14} fontWeight="700" color="$color12">
                        Dosya seçmek için tıkla
                      </Text>
                      <Text fontSize={12} color="$color10">
                        Desteklenen türler: {(catalog?.login.acceptedExtensions ?? ['.json']).join(' ')}
                      </Text>
                    </YStack>
                    <Button
                      size="$3"
                      bg="$green9"
                      borderRadius="$10"
                      onPress={(e: any) => {
                        e?.stopPropagation?.()
                        onPick()
                      }}
                      icon={<FileUp size={16} color="white" />}
                    >
                      <Text color="white" fontWeight="700" fontSize={13}>Dosya seç</Text>
                    </Button>
                  </XStack>
                </YStack>

                {files.length > 0 ? (
                  <YStack gap="$2">
                    {files.map((file) => (
                      <XStack
                        key={`${file.name}-${file.size}`}
                        items="center"
                        gap="$3"
                        px="$3"
                        py="$2.5"
                        borderRadius="$4"
                        bg="$color2"
                        borderWidth={1}
                        borderColor="$color5"
                      >
                        <CheckCircle2 size={16} color="$green10" />
                        <YStack flex={1}>
                          <Text fontSize={13} fontWeight="700" color="$color12" numberOfLines={1}>
                            {file.name}
                          </Text>
                          <Text fontSize={11} color="$color10">
                            {(file.size / 1024).toFixed(1)} KB
                          </Text>
                        </YStack>
                        <Button
                          size="$2"
                          chromeless
                          circular
                          icon={X}
                          onPress={() => removeFile(file.name)}
                          aria-label={`${file.name} kaldır`}
                        />
                      </XStack>
                    ))}
                  </YStack>
                ) : null}

                {error ? (
                  <XStack bg="$red2" borderWidth={1} borderColor="$red6" p="$3" borderRadius="$4">
                    <Text color="$red10" fontSize={13}>
                      {error}
                    </Text>
                  </XStack>
                ) : null}

                {status ? (
                  <XStack items="center" gap="$2" px="$2">
                    {busy ? <Spinner size="small" color="$green10" /> : <CheckCircle2 size={16} color="$green10" />}
                    <Text fontSize={13} color="$color11">
                      {status}
                    </Text>
                  </XStack>
                ) : null}

                <Button
                  size="$5"
                  bg="$green9"
                  borderRadius="$10"
                  onPress={handleConnect}
                  disabled={busy || files.length === 0}
                  opacity={busy || files.length === 0 ? 0.7 : 1}
                  icon={busy ? undefined : <Link2 size={18} color="white" />}
                  pressStyle={{ opacity: 0.9, scale: 0.99 }}
                >
                  <Text color="white" fontWeight="700" fontSize={15}>
                    {busy ? (catalog?.login.readingLabel ?? 'Bağlanıyor...') : (catalog?.login.ctaLabel ?? 'Dosyaları oku ve bağlan')}
                  </Text>
                </Button>

                <XStack justify="center" gap="$2" flexWrap="wrap">
                  <Text fontSize={11} color="$color10" text="center">
                    Seçtiğin dosyalar tarayıcıda okunur; doğrulama için API isteği gönderilir.
                  </Text>
                </XStack>
              </YStack>
            </YStack>

            <XStack justify="center">
              <Anchor href="https://township.example" target="_blank" rel="noreferrer" color="$color10" fontSize={12}>
                Güvenli bağlantı · Township Kasaba Pazarı
              </Anchor>
            </XStack>
          </YStack>
        </YStack>
        <SiteFooter />
      </ScrollView>
    </YStack>
  )
}
