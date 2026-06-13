'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import type { CartItem } from '@/types'
import { formatPrice } from '@/lib/settings'

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const load = () => {
      const stored = JSON.parse(localStorage.getItem('prud_cart') ?? '[]')
      setCart(stored)
      setLoaded(true)
    }
    load()
    window.addEventListener('cart_updated', load)
    return () => window.removeEventListener('cart_updated', load)
  }, [])

  const updateQty = (id: string, qty: number) => {
    const updated = cart
      .map((item) => item.product.id === id ? { ...item, quantity: qty } : item)
      .filter((item) => item.quantity > 0)
    setCart(updated)
    localStorage.setItem('prud_cart', JSON.stringify(updated))
    window.dispatchEvent(new Event('cart_updated'))
  }

  const remove = (id: string) => {
    const updated = cart.filter((item) => item.product.id !== id)
    setCart(updated)
    localStorage.setItem('prud_cart', JSON.stringify(updated))
    window.dispatchEvent(new Event('cart_updated'))
  }

  const subtotal = cart.reduce((sum, item) => sum + ((item.product.price ?? 0) * item.quantity), 0)

  if (!loaded) return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center text-gray-400">Chargement...</div>
  )

  if (cart.length === 0) return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-4">🛒</div>
      <h1 className="text-xl font-bold text-gray-800 mb-2">Votre panier est vide</h1>
      <p className="text-gray-500 mb-8">Ajoutez des produits pour passer commande</p>
      <Link href="/boutique"
        className="inline-block px-8 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-colors">
        Découvrir la boutique
      </Link>
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">
        🛒 Mon panier <span className="text-gray-400 font-normal text-lg">({cart.length} article{cart.length > 1 ? 's' : ''})</span>
      </h1>

      <div className="space-y-4 mb-8">
        {cart.map(({ product, quantity }) => (
          <div key={product.id} className="flex items-center gap-4 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
              {product.images[0] ? (
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-2xl">🛍️</div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <Link href={`/boutique/${product.slug}`}>
                <p className="text-sm font-semibold text-gray-800 hover:text-blue-600 line-clamp-2">{product.name}</p>
              </Link>
              <p className="text-base font-bold text-blue-600 mt-1">{formatPrice(product.price)}</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button onClick={() => updateQty(product.id, quantity - 1)}
                className="w-8 h-8 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center font-bold text-sm">{quantity}</span>
              <button onClick={() => updateQty(product.id, quantity + 1)}
                className="w-8 h-8 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => remove(product.id)}
                className="w-8 h-8 rounded-xl hover:bg-red-50 flex items-center justify-center transition-colors text-gray-400 hover:text-red-500 ml-1">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600">Sous-total</span>
          <span className="font-semibold">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-100">
          <span className="text-gray-600">Livraison</span>
          <span className="text-sm text-gray-400">Calculée à la commande</span>
        </div>
        <div className="flex justify-between items-center mb-6">
          <span className="text-lg font-bold text-gray-900">Total estimé</span>
          <span className="text-xl font-black text-blue-600">{formatPrice(subtotal)}</span>
        </div>
        <Link href="/commander"
          className="flex items-center justify-center gap-2 w-full py-4 bg-blue-600 hover:bg-blue-700
            text-white font-bold rounded-2xl transition-colors shadow-sm text-lg">
          <ShoppingBag className="w-5 h-5" />
          Passer la commande
        </Link>
      </div>
    </div>
  )
}
