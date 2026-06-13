'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'

function formatPrice(amount: number | null): string {
  if (amount === null || amount === undefined) return 'Prix sur demande'
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
  }).format(amount)
}

export default function CartPage() {
  const [cart, setCart] = useState([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const load = () => {
      const stored = JSON.parse(localStorage.getItem('prud_cart') || '[]')
      setCart(stored)
      setLoaded(true)
    }
    load()
    window.addEventListener('cart_updated', load)
    return () => window.removeEventListener('cart_updated', load)
  }, [])

  const updateQty = (id, qty) => {
    const updated = cart
      .map((item) => item.product.id === id ? { ...item, quantity: qty } : item)
      .filter((item) => item.quantity > 0)
    setCart(updated)
    localStorage.setItem('prud_cart', JSON.stringify(updated))
    window.dispatchEvent(new Event('cart_updated'))
  }

  const remove = (id) => {
    const updated = cart.filter((item) => item.product.id !== id)
    setCart(updated)
    localStorage.setItem('prud_cart', JSON.stringify(updated))
    window.dispatchEvent(new Event('cart_updated'))
  }

  const subtotal = cart.reduce((sum, item) => sum + ((item.product.price || 0) * item.quantity), 0)

  if (!loaded) return <div className="max-w-3xl mx-auto px-4 py-16 text-center">Chargement...</div>

  if (cart.length === 0) return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-4">🛒</div>
      <h1 className="text-xl font-bold text-gray-800 mb-2">Votre panier est vide</h1>
      <Link href="/boutique" className="inline-block px-8 py-3 bg-blue-600 text-white font-bold rounded-2xl">
        Decouvrir la boutique
      </Link>
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Mon panier</h1>
      <div className="space-y-4 mb-8">
        {cart.map(({ product, quantity }) => (
          <div key={product.id} className="flex items-center gap-4 bg-white rounded-2xl p-4 border">
            <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50">
              {product.images[0] && <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">{product.name}</p>
              <p className="text-blue-600 font-bold">{formatPrice(product.price)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQty(product.id, quantity - 1)} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center font-bold">{quantity}</span>
              <button onClick={() => updateQty(product.id, quantity + 1)} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => remove(product.id)} className="w-8 h-8 rounded-xl text-red-400 flex items-center justify-center">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-6 border">
        <div className="flex justify-between mb-6">
          <span className="font-bold">Total</span>
          <span className="text-xl font-black text-blue-600">{formatPrice(subtotal)}</span>
        </div>
        <Link href="/commander" className="flex items-center justify-center gap-2 w-full py-4 bg-blue-600 text-white font-bold rounded-2xl">
          <ShoppingBag className="w-5 h-5" />
          Passer la commande
        </Link>
      </div>
    </div>
  )
}
