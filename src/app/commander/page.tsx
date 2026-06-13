'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { CartItem, CheckoutFormData, SiteSettings } from '@/types'
import { MessageCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

function formatPrice(amount: number | null): string {
  if (amount === null || amount === undefined) return 'Prix sur demande'
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
  }).format(amount)
}



function buildWhatsApp(template: string, number: string, items: CartItem[], total: number, customer: CheckoutFormData) {
  const itemsText = items.map(({ product, quantity }) =>
    `• ${product.name} x${quantity} — ${formatPrice((product.price ?? 0) * quantity)}`
  ).join('\n')

  const msg = template
    .replace('{items}', itemsText)
    .replace('{total}', formatPrice(total))
    .replace('{name}', customer.customer_name)
    .replace('{address}', customer.customer_address || 'Non précisée')

  const clean = number.replace(/\D/g, '')
  return `https://wa.me/${clean}?text=${encodeURIComponent(msg)}`
}

export default function CommanderPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [settings, setSettings] = useState<Partial<SiteSettings>>({})
  const [form, setForm] = useState<CheckoutFormData>({
    customer_name: '', customer_phone: '', customer_email: '',
    customer_address: '', notes: '',
  })
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem('prud_cart') ?? '[]'))
    // Fetch settings
    supabase.from('site_settings')
      .select('key, value, type')
      .in('key', ['contact_whatsapp', 'whatsapp_order_template', 'kkiapay_enabled', 'kkiapay_public_key'])
      .then(({ data }) => {
        const s: Record<string, string> = {}
        data?.forEach((r) => { s[r.key] = r.value ?? '' })
        setSettings(s as Partial<SiteSettings>)
      })
  }, [])

  const total = cart.reduce((sum, { product, quantity }) => sum + ((product.price ?? 0) * quantity), 0)

  const handleOrder = async () => {
    if (!form.customer_name.trim() || !form.customer_phone.trim()) {
      toast.error('Nom et téléphone requis')
      return
    }
    setLoading(true)

    // Save order to Supabase
    const { error } = await supabase.from('orders').insert({
      customer_name: form.customer_name,
      customer_phone: form.customer_phone,
      customer_email: form.customer_email || null,
      customer_address: form.customer_address || null,
      items: cart.map(({ product, quantity }) => ({
        product_id: product.id,
        product_name: product.name,
        product_image: product.images[0] ?? '',
        price: product.price ?? 0,
        quantity,
        subtotal: (product.price ?? 0) * quantity,
      })),
      subtotal: total,
      total,
      notes: form.notes || null,
      payment_method: 'whatsapp',
    })

    if (error) {
      toast.error('Erreur lors de la commande')
      setLoading(false)
      return
    }

    // Clear cart
    localStorage.removeItem('prud_cart')
    window.dispatchEvent(new Event('cart_updated'))

    // Open WhatsApp
    const waUrl = buildWhatsApp(
      (settings.whatsapp_order_template as string) || 'Bonjour ! Je commande :\n{items}\nTotal: {total}\nNom: {name}',
      settings.contact_whatsapp as string || '',
      cart, total, form
    )
    window.open(waUrl, '_blank')

    toast.success('Commande enregistrée !')
    router.push('/?merci=1')
  }

  const inputCls = "w-full px-3.5 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"

  if (cart.length === 0) return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <p className="text-4xl mb-3">🛒</p>
      <p className="font-bold text-gray-700 mb-4">Votre panier est vide</p>
      <a href="/boutique" className="text-blue-600 underline">Retour à la boutique</a>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">📦 Finaliser ma commande</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Form */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
            <h2 className="font-semibold text-gray-900">Vos informations</h2>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nom complet *</label>
              <input value={form.customer_name} onChange={(e) => setForm((p) => ({ ...p, customer_name: e.target.value }))}
                className={inputCls} placeholder="Jean Dupont" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Téléphone / WhatsApp *</label>
              <input value={form.customer_phone} onChange={(e) => setForm((p) => ({ ...p, customer_phone: e.target.value }))}
                className={inputCls} placeholder="+229 XXXXXXXX" type="tel" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email (optionnel)</label>
              <input value={form.customer_email} onChange={(e) => setForm((p) => ({ ...p, customer_email: e.target.value }))}
                className={inputCls} placeholder="email@exemple.com" type="email" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Adresse de livraison</label>
              <textarea value={form.customer_address} onChange={(e) => setForm((p) => ({ ...p, customer_address: e.target.value }))}
                className={`${inputCls} resize-none`} rows={2} placeholder="Quartier, ville..." />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Notes (optionnel)</label>
              <textarea value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                className={`${inputCls} resize-none`} rows={2} placeholder="Instructions particulières..." />
            </div>
          </div>

          {/* KKiaPay placeholder (future) */}
          {(settings.kkiapay_enabled as unknown as string) === 'true' && (
            <div className="bg-purple-50 border border-purple-100 rounded-2xl p-4">
              <p className="text-sm font-semibold text-purple-700 mb-1">💳 Paiement mobile disponible</p>
              <p className="text-xs text-purple-500">KKiaPay activé — intégration en cours</p>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-4">
            <h2 className="font-semibold text-gray-900 mb-4">Récapitulatif</h2>

            <div className="space-y-3 mb-6">
              {cart.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                    {product.images[0] && (
                      <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-700 line-clamp-1">{product.name}</p>
                    <p className="text-xs text-gray-400">x{quantity}</p>
                  </div>
                  <span className="text-sm font-bold text-gray-800 flex-shrink-0">
                    {formatPrice((product.price ?? 0) * quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-900">Total</span>
                <span className="text-xl font-black text-blue-600">{formatPrice(total)}</span>
              </div>
            </div>

            <button onClick={handleOrder} disabled={loading}
              className="flex items-center justify-center gap-2 w-full py-4 bg-green-500 hover:bg-green-600
                text-white font-bold rounded-2xl transition-colors shadow-sm text-base
                disabled:opacity-50 disabled:cursor-not-allowed">
              <MessageCircle className="w-5 h-5" />
              {loading ? 'Traitement...' : 'Commander via WhatsApp'}
            </button>

            <p className="text-xs text-center text-gray-400 mt-3">
              Vous serez redirigé vers WhatsApp pour confirmer
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
