import { createClient } from '@/lib/supabase/server'
import type { SiteSettings } from '@/types'

let cachedSettings: SiteSettings | null = null
let cacheTime = 0
const CACHE_DURATION = 60 * 1000 // 1 minute

export async function getSettings(): Promise<SiteSettings> {
  const now = Date.now()
  if (cachedSettings && now - cacheTime < CACHE_DURATION) {
    return cachedSettings
  }

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('site_settings')
    .select('key, value, type')

  if (error) throw error

  const settings: Record<string, string | boolean | number | string[]> = {}

  for (const row of data ?? []) {
    if (row.type === 'boolean') {
      settings[row.key] = row.value === 'true'
    } else if (row.type === 'json') {
      try {
        settings[row.key] = JSON.parse(row.value ?? '[]')
      } catch {
        settings[row.key] = []
      }
    } else {
      settings[row.key] = row.value ?? ''
    }
  }

  cachedSettings = settings as SiteSettings
  cacheTime = now
  return cachedSettings
}

export function clearSettingsCache() {
  cachedSettings = null
  cacheTime = 0
}

// Build WhatsApp order URL
export function buildWhatsAppOrderUrl(
  template: string,
  whatsappNumber: string,
  items: { name: string; quantity: number; price: number }[],
  total: number,
  customer: { name: string; address: string }
): string {
  const itemsText = items
    .map((i) => `• ${i.name} x${i.quantity} — ${formatPrice(i.price * i.quantity)}`)
    .join('\n')

  const message = template
    .replace('{items}', itemsText)
    .replace('{total}', formatPrice(total))
    .replace('{name}', customer.name)
    .replace('{address}', customer.address)

  const cleanNumber = whatsappNumber.replace(/\s+/g, '').replace(/[^+\d]/g, '')
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
}

export function formatPrice(amount: number | null): string {
  if (amount === null || amount === undefined) return 'Prix sur demande'
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}
