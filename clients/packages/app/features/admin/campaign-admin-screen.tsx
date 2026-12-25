'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Button,
  H2,
  H3,
  Paragraph,
  ScrollView,
  Separator,
  Spinner,
  Text,
  XStack,
  YStack,
} from '@my/ui'

type CampaignType = 'CLAN' | 'USER' | 'GENERAL'

type Campaign = {
  campaignId: string
  name: string
  type: CampaignType
  discountRate: number
  usageLimit: number
  usedCount: number
  remainingUses: number
  startsAt: string
  endsAt: string
  active: boolean
  description: string | null
  clanId: string | null
  userId: string | null
  createdAt: string
}

type Usage = {
  campaignId: string
  userId: string
  paymentId: string
  transactionId: string
  status: 'RESERVED' | 'REDEEMED' | 'RELEASED'
  discountRate: number
  originalPrice: number
  discountAmount: number
  discountedPrice: number
  clanId: string | null
  createdAt: string
  payment?: {
    paymentId: string
    status: string
    price: number
    finalPrice: number
    discountAmount: number | null
    providerReference: string | null
    createdAt: string
  } | null
}

const emptyForm = {
  name: '',
  type: 'GENERAL' as CampaignType,
  discountRate: '10',
  usageLimit: '30',
  startsAt: '',
  endsAt: '',
  active: true,
  description: '',
  clanId: '',
  userId: '',
}

function toLocalInput(iso?: string) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

function fromLocalInput(v: string) {
  return new Date(v).toISOString()
}

function getBaseUrl() {
  const raw = typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_BACKEND_URL : undefined
  return raw ? raw.replace(/\/+$/, '') : ''
}

async function api<T>(path: string, adminKey: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  headers.set('x-admin-key', adminKey)
  if (init.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json')
  const res = await fetch(`${getBaseUrl()}${path}`, { ...init, headers, cache: 'no-store' })
  const body = await res.json().catch(() => null)
  if (!res.ok) {
    throw new Error(body?.error?.message ?? `İstek başarısız (${res.status})`)
  }
  return body as T
}

export function CampaignAdminScreen() {
  const [adminKey, setAdminKey] = useState('')
  const [keyInput, setKeyInput] = useState('')
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [usages, setUsages] = useState<Usage[]>([])
  const [usageCampaign, setUsageCampaign] = useState<Campaign | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('township-admin-key') : null
    if (saved) {
      setAdminKey(saved)
      setKeyInput(saved)
    }
  }, [])

  const load = async (key = adminKey) => {
    if (!key) return
    setLoading(true)
    setError(null)
    try {
      const data = await api<{ campaigns: Campaign[] }>('/api/admin/campaigns', key)
      setCampaigns(data.campaigns)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Kampanyalar yüklenemedi')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (adminKey) void load(adminKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminKey])

  const saveKey = () => {
    const v = keyInput.trim()
    if (!v) return
    localStorage.setItem('township-admin-key', v)
    setAdminKey(v)
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const submit = async () => {
    setBusy(true)
    setError(null)
    try {
      const payload = {
        name: form.name,
        type: form.type,
        discountRate: Number(form.discountRate),
        usageLimit: Number(form.usageLimit),
        startsAt: fromLocalInput(form.startsAt),
        endsAt: fromLocalInput(form.endsAt),
        active: form.active,
        description: form.description || null,
        clanId: form.type === 'CLAN' ? form.clanId : null,
        userId: form.type === 'USER' ? form.userId : null,
      }
      if (editingId) {
        await api(`/api/admin/campaigns/${editingId}`, adminKey, { method: 'PATCH', body: JSON.stringify(payload) })
      } else {
        await api('/api/admin/campaigns', adminKey, { method: 'POST', body: JSON.stringify(payload) })
      }
      resetForm()
      await load()
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Kaydedilemedi')
    } finally {
      setBusy(false)
    }
  }

  const edit = (c: Campaign) => {
    setEditingId(c.campaignId)
    setForm({
      name: c.name,
      type: c.type,
      discountRate: String(c.discountRate),
      usageLimit: String(c.usageLimit),
      startsAt: toLocalInput(c.startsAt),
      endsAt: toLocalInput(c.endsAt),
      active: c.active,
      description: c.description ?? '',
      clanId: c.clanId ?? '',
      userId: c.userId ?? '',
    })
  }

  const deactivate = async (id: string) => {
    setBusy(true)
    setError(null)
    try {
      await api(`/api/admin/campaigns/${id}/deactivate`, adminKey, { method: 'POST' })
      await load()
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Pasife alınamadı')
    } finally {
      setBusy(false)
    }
  }

  const openUsages = async (c: Campaign) => {
    setUsageCampaign(c)
    setUsages([])
    setError(null)
    try {
      const data = await api<{ usages: Usage[] }>(`/api/admin/campaigns/${c.campaignId}/usages`, adminKey)
      setUsages(data.usages)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Kullanımlar yüklenemedi')
    }
  }

  const totals = useMemo(() => {
    const active = campaigns.filter((c) => c.active).length
    const used = campaigns.reduce((s, c) => s + c.usedCount, 0)
    return { active, used, total: campaigns.length }
  }, [campaigns])

  return (
    <YStack flex={1} minHeight="100vh" bg="$background">
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <YStack maxWidth={1200} width="100%" alignSelf="center" px="$4" py="$6" gap="$4" $sm={{ px: '$6' }}>
          <YStack gap="$2">
            <Text fontSize={12} fontWeight="700" color="$green10" letterSpacing={0.5}>ADMIN</Text>
            <H2 fontFamily="$heading" size="$8" color="$color12">Kampanya Yönetimi</H2>
            <Paragraph color="$color11">İndirim kampanyalarını oluşturun, düzenleyin ve kullanımları takip edin.</Paragraph>
          </YStack>

          <YStack bg="$color2" borderWidth={1} borderColor="$color5" borderRadius="$6" p="$4" gap="$3">
            <Text fontWeight="700" color="$color12">Admin Erişimi</Text>
            <XStack gap="$2" flexWrap="wrap" items="flex-end">
              <YStack flex={1} minWidth={260} gap="$1">
                <Text fontSize={12} color="$color11">X-Admin-Key</Text>
                <input
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  placeholder="ADMIN_API_KEY"
                  style={{ height: 44, padding: '0 12px', borderRadius: 10, border: '1px solid #ddd', width: '100%' }}
                />
              </YStack>
              <Button bg="$green9" onPress={saveKey}><Text color="white" fontWeight="700">Kaydet / Yenile</Text></Button>
            </XStack>
            <Text fontSize={12} color="$color10">Backend <code>ADMIN_API_KEY</code> env değeri ile eşleşmelidir. İstekler sadece backend'e gider.</Text>
          </YStack>

          {error ? <Text color="$red10">{error}</Text> : null}

          <XStack gap="$3" flexWrap="wrap">
            <StatCard label="Toplam Kampanya" value={String(totals.total)} />
            <StatCard label="Aktif" value={String(totals.active)} />
            <StatCard label="Toplam Kullanım" value={String(totals.used)} />
          </XStack>

          <YStack bg="$background" borderWidth={1} borderColor="$color5" borderRadius="$6" p="$4" gap="$3">
            <H3 fontFamily="$heading" size="$6" color="$color12">{editingId ? 'Kampanyayı Düzenle' : 'Yeni Kampanya'}</H3>
            <XStack gap="$3" flexWrap="wrap">
              <Field label="Kampanya adı">
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} />
              </Field>
              <Field label="İndirim türü">
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as CampaignType })} style={inputStyle}>
                  <option value="GENERAL">Genel</option>
                  <option value="CLAN">Klan</option>
                  <option value="USER">Kullanıcı</option>
                </select>
              </Field>
              <Field label="İndirim oranı (%)">
                <input type="number" min={1} max={100} value={form.discountRate} onChange={(e) => setForm({ ...form, discountRate: e.target.value })} style={inputStyle} />
              </Field>
              <Field label="Kullanım limiti">
                <input type="number" min={1} value={form.usageLimit} onChange={(e) => setForm({ ...form, usageLimit: e.target.value })} style={inputStyle} />
              </Field>
              <Field label="Başlangıç">
                <input type="datetime-local" value={form.startsAt} onChange={(e) => setForm({ ...form, startsAt: e.target.value })} style={inputStyle} />
              </Field>
              <Field label="Bitiş">
                <input type="datetime-local" value={form.endsAt} onChange={(e) => setForm({ ...form, endsAt: e.target.value })} style={inputStyle} />
              </Field>
              {form.type === 'CLAN' ? (
                <Field label="Clan ID">
                  <input value={form.clanId} onChange={(e) => setForm({ ...form, clanId: e.target.value })} style={inputStyle} placeholder="Örn: 12345" />
                </Field>
              ) : null}
              {form.type === 'USER' ? (
                <Field label="User ID">
                  <input value={form.userId} onChange={(e) => setForm({ ...form, userId: e.target.value })} style={inputStyle} placeholder="Örn: 65f..." />
                </Field>
              ) : null}
              <Field label="Açıklama (opsiyonel)">
                <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} style={inputStyle} />
              </Field>
            </XStack>
            <XStack gap="$3" items="center" flexWrap="wrap">
              <label style={{ display: 'flex', gap: 8, alignItems: 'center', color: '#333' }}>
                <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
                Aktif
              </label>
              <Button bg="$green9" disabled={busy || !adminKey} onPress={submit}>
                <Text color="white" fontWeight="700">{busy ? 'Kaydediliyor...' : (editingId ? 'Güncelle' : 'Oluştur')}</Text>
              </Button>
              {editingId ? <Button bg="$color4" onPress={resetForm}><Text color="$color12">Vazgeç</Text></Button> : null}
            </XStack>
          </YStack>

          <YStack bg="$background" borderWidth={1} borderColor="$color5" borderRadius="$6" p="$4" gap="$3">
            <XStack justify="space-between" items="center" gap="$2" flexWrap="wrap">
              <H3 fontFamily="$heading" size="$6" color="$color12">Kampanyalar</H3>
              <Button bg="$color3" borderWidth={1} borderColor="$color5" onPress={() => load()} disabled={loading || !adminKey}>
                <Text color="$color11">{loading ? 'Yükleniyor...' : 'Yenile'}</Text>
              </Button>
            </XStack>
            {loading ? <XStack gap="$2" items="center"><Spinner size="small" color="$green9" /><Text color="$color11">Yükleniyor...</Text></XStack> : null}
            {!loading && campaigns.length === 0 ? <Text color="$color10">Henüz kampanya yok.</Text> : null}
            {campaigns.map((c) => (
              <YStack key={c.campaignId} borderWidth={1} borderColor="$color5" borderRadius="$4" p="$3" gap="$2" bg="$color1">
                <XStack justify="space-between" gap="$3" flexWrap="wrap" items="flex-start">
                  <YStack gap="$1" flex={1} minWidth={260}>
                    <XStack gap="$2" items="center" flexWrap="wrap">
                      <Text fontWeight="700" color="$color12" fontSize={16}>{c.name}</Text>
                      <Badge text={c.type} tone={c.type === 'GENERAL' ? 'green' : c.type === 'CLAN' ? 'blue' : 'orange'} />
                      <Badge text={c.active ? 'Aktif' : 'Pasif'} tone={c.active ? 'green' : 'gray'} />
                    </XStack>
                    <Text fontSize={13} color="$color11">
                      %{c.discountRate} indirim · Kullanım: {c.usedCount}/{c.usageLimit} (kalan {c.remainingUses})
                    </Text>
                    <Text fontSize={12} color="$color10">
                      {new Date(c.startsAt).toLocaleString('tr-TR')} → {new Date(c.endsAt).toLocaleString('tr-TR')}
                    </Text>
                    <Text fontSize={12} color="$color10">
                      {c.type === 'CLAN' ? `Clan ID: ${c.clanId ?? '-'}` : c.type === 'USER' ? `User ID: ${c.userId ?? '-'}` : 'Herkese açık'}
                      {c.description ? ` · ${c.description}` : ''}
                    </Text>
                  </YStack>
                  <XStack gap="$2" flexWrap="wrap">
                    <Button size="$3" bg="$color3" borderWidth={1} borderColor="$color5" onPress={() => edit(c)}><Text color="$color11">Düzenle</Text></Button>
                    <Button size="$3" bg="$color3" borderWidth={1} borderColor="$color5" onPress={() => openUsages(c)}><Text color="$color11">Kullanımlar</Text></Button>
                    {c.active ? <Button size="$3" bg="$red3" borderWidth={1} borderColor="$red6" onPress={() => deactivate(c.campaignId)}><Text color="$red11">Pasife al</Text></Button> : null}
                  </XStack>
                </XStack>
              </YStack>
            ))}
          </YStack>

          {usageCampaign ? (
            <YStack bg="$background" borderWidth={1} borderColor="$color5" borderRadius="$6" p="$4" gap="$3">
              <XStack justify="space-between" items="center" gap="$2" flexWrap="wrap">
                <H3 fontFamily="$heading" size="$6" color="$color12">Kullanımlar: {usageCampaign.name}</H3>
                <Button size="$3" bg="$color3" onPress={() => { setUsageCampaign(null); setUsages([]) }}><Text color="$color11">Kapat</Text></Button>
              </XStack>
              {usages.length === 0 ? <Text color="$color10">Kullanım kaydı yok.</Text> : null}
              {usages.map((u) => (
                <YStack key={`${u.campaignId}-${u.userId}-${u.paymentId}`} borderTopWidth={1} borderTopColor="$color5" pt="$2" gap="$1">
                  <Text fontSize={13} color="$color12" fontWeight="700">User: {u.userId} {u.clanId ? `· Clan: ${u.clanId}` : ''}</Text>
                  <Text fontSize={12} color="$color11">Durum: {u.status} · İndirim: %{u.discountRate} · {u.originalPrice} → {u.discountedPrice}</Text>
                  <Text fontSize={12} color="$color10">Ödeme: {u.paymentId} {u.payment ? `· ${u.payment.status} · ref: ${u.payment.providerReference ?? '-'}` : ''}</Text>
                  <Text fontSize={12} color="$color10">{new Date(u.createdAt).toLocaleString('tr-TR')}</Text>
                </YStack>
              ))}
            </YStack>
          ) : null}
        </YStack>
      </ScrollView>
    </YStack>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <YStack minWidth={220} flex={1} gap="$1">
      <Text fontSize={12} fontWeight="700" color="$color10">{label}</Text>
      {children}
    </YStack>
  )
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <YStack minWidth={160} flex={1} bg="$color2" borderWidth={1} borderColor="$color5" borderRadius="$5" p="$3" gap="$1">
      <Text fontSize={11} fontWeight="700" color="$color10" letterSpacing={0.4}>{label}</Text>
      <Text fontSize={24} fontWeight="700" color="$color12">{value}</Text>
    </YStack>
  )
}

function Badge({ text, tone }: { text: string; tone: 'green' | 'gray' | 'blue' | 'orange' }) {
  const colors: Record<string, { bg: string; border: string; color: string }> = {
    green: { bg: '#eef8ef', border: '#bfe2c2', color: '#2f7a3a' },
    gray: { bg: '#f3f3f3', border: '#ddd', color: '#666' },
    blue: { bg: '#eef5ff', border: '#c8daf8', color: '#2a5ea8' },
    orange: { bg: '#fff6ea', border: '#f2d7b2', color: '#a85e18' },
  }
  const c = colors[tone]
  return (
    <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 8px', borderRadius: 999, background: c.bg, border: `1px solid ${c.border}`, color: c.color }}>
      {text}
    </span>
  )
}

const inputStyle: React.CSSProperties = {
  height: 44,
  padding: '0 12px',
  borderRadius: 10,
  border: '1px solid #ddd',
  width: '100%',
  background: 'white',
}
