'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ShoppingCart, Menu, X, Search } from 'lucide-react'
import type { SiteSettings } from '@/types'

export default function Navbar({ settings }: { settings: SiteSettings }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          {(settings.shop_logo as string) ? (
            <img src={settings.shop_logo as string} alt={settings.shop_name as string} className="h-9 w-auto" />
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-orange-400 flex items-center justify-center">
                <span className="text-white font-black text-sm">P</span>
              </div>
              <span className="font-black text-gray-900 text-lg hidden sm:block">
                {settings.shop_name as string}
              </span>
            </div>
          )}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/boutique" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
            Boutique
          </Link>
          <Link href="/boutique?cat=cosmetique-beaute" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">
            Beauté
          </Link>
          <Link href="/boutique?cat=sante-bien-etre" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">
            Santé
          </Link>
          <Link href="/contact" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/boutique"
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors hidden sm:flex"
          >
            <Search className="w-5 h-5 text-gray-500" />
          </Link>
          <Link
            href="/panier"
            className="relative flex items-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-700
              text-white rounded-xl transition-colors text-sm font-medium"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Panier</span>
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-2">
          {[
            { href: '/boutique', label: '🛍️ Boutique' },
            { href: '/boutique?cat=cosmetique-beaute', label: '✨ Cosmétique & Beauté' },
            { href: '/boutique?cat=sante-bien-etre', label: '🌿 Santé & Bien-être' },
            { href: '/boutique?cat=jouets-enfants', label: '🧸 Jouets & Enfants' },
            { href: '/boutique?cat=accessoires-tech', label: '📱 Accessoires Tech' },
            { href: '/contact', label: '📞 Contact' },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block py-2.5 px-3 rounded-xl text-sm font-medium text-gray-700
                hover:bg-gray-50 transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
