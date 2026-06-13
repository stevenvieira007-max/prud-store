'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import {
  LayoutDashboard,
  Package,
  FolderOpen,
  ShoppingCart,
  Settings,
  LogOut,
  Store,
  Image as ImageIcon,
  FileText,
  Megaphone,
} from 'lucide-react'

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/products', label: 'Produits', icon: Package },
  { href: '/admin/categories', label: 'Catégories', icon: FolderOpen },
  { href: '/admin/orders', label: 'Commandes', icon: ShoppingCart },
  { href: '/admin/banners', label: 'Bannières', icon: ImageIcon },
  { href: '/admin/pages', label: 'Pages (CGV...)', icon: FileText },
  { href: '/admin/settings', label: 'Paramètres', icon: Settings },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-60 bg-gray-950 flex-col h-full">
        {/* Logo */}
        <div className="p-5 border-b border-gray-800">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-orange-400 flex items-center justify-center">
              <span className="text-sm font-black text-white">P</span>
            </div>
            <div>
              <span className="text-white font-bold text-sm">Prud_Store</span>
              <p className="text-gray-500 text-xs">Administration</p>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {navItems.map(({ href, label, icon: Icon, exact }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                transition-all duration-150
                ${isActive(href, exact)
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
            >
              <Icon className="w-4.5 h-4.5 flex-shrink-0" />
              {label}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-gray-800 space-y-0.5">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
              text-gray-400 hover:text-white hover:bg-gray-800 transition-all"
          >
            <Store className="w-4 h-4" />
            Voir la boutique
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
              text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-gray-950 border-b border-gray-800 px-4 py-3 flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-orange-400 flex items-center justify-center">
            <span className="text-xs font-black text-white">P</span>
          </div>
          <span className="text-white font-bold text-sm">Admin</span>
        </Link>
        <div className="flex items-center gap-1">
          {navItems.slice(0, 4).map(({ href, icon: Icon, label, exact }) => (
            <Link
              key={href}
              href={href}
              title={label}
              className={`p-2 rounded-lg transition-all
                ${isActive(href, exact) ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              <Icon className="w-4 h-4" />
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
