'use client'

import { ShoppingCart, Check } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import type { Product } from '@/types'

export default function AddToCartButton({ product }: { product: Product }) {
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    // Get current cart from localStorage
    const cart = JSON.parse(localStorage.getItem('prud_cart') ?? '[]')
    const existing = cart.findIndex((item: any) => item.product.id === product.id)

    if (existing >= 0) {
      cart[existing].quantity += 1
    } else {
      cart.push({ product, quantity: 1 })
    }

    localStorage.setItem('prud_cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('cart_updated'))

    setAdded(true)
    toast.success('Ajouté au panier !')
    setTimeout(() => setAdded(false), 2000)
  }

  if (product.stock === 0) {
    return (
      <button
        disabled
        className="flex items-center justify-center gap-2 w-full py-3.5 bg-gray-100 text-gray-400 font-bold rounded-2xl cursor-not-allowed"
      >
        Rupture de stock
      </button>
    )
  }

  return (
    <button
      onClick={handleAdd}
      className={`flex items-center justify-center gap-2 w-full py-3.5 font-bold rounded-2xl
        transition-all duration-200 shadow-sm
        ${added
          ? 'bg-green-500 text-white'
          : 'bg-blue-600 hover:bg-blue-700 text-white'
        }`}
    >
      {added ? (
        <><Check className="w-5 h-5" /> Ajouté !</>
      ) : (
        <><ShoppingCart className="w-5 h-5" /> Ajouter au panier</>
      )}
    </button>
  )
}
