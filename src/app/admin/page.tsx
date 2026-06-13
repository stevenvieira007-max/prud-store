import { createClient } from '@/lib/supabase/server'
import { Package, ShoppingCart, FolderOpen, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  const [
    { count: productsCount },
    { count: ordersCount },
    { count: categoriesCount },
    { count: pendingCount },
  ] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('orders').select('*', { count: 'exact', head: true }),
    supabase.from('categories').select('*', { count: 'exact', head: true }),
    supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
  ])

  const { data: recentOrders } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  const stats = [
    { label: 'Produits', value: productsCount ?? 0, icon: Package, color: 'blue', href: '/admin/products' },
    { label: 'Commandes', value: ordersCount ?? 0, icon: ShoppingCart, color: 'orange', href: '/admin/orders' },
    { label: 'Catégories', value: categoriesCount ?? 0, icon: FolderOpen, color: 'green', href: '/admin/categories' },
    { label: 'En attente', value: pendingCount ?? 0, icon: TrendingUp, color: 'red', href: '/admin/orders?status=pending' },
  ]

  const colorMap: Record<string, string> = {
    blue: 'bg-blue-500/10 text-blue-500',
    orange: 'bg-orange-500/10 text-orange-500',
    green: 'bg-green-500/10 text-green-500',
    red: 'bg-red-500/10 text-red-500',
  }

  const statusLabels: Record<string, { label: string; color: string }> = {
    pending: { label: 'En attente', color: 'bg-yellow-100 text-yellow-700' },
    confirmed: { label: 'Confirmée', color: 'bg-blue-100 text-blue-700' },
    shipped: { label: 'Expédiée', color: 'bg-purple-100 text-purple-700' },
    delivered: { label: 'Livrée', color: 'bg-green-100 text-green-700' },
    cancelled: { label: 'Annulée', color: 'bg-red-100 text-red-700' },
  }

  return (
    <div className="p-6 md:p-8 mt-12 md:mt-0">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-500 text-sm mt-1">Vue d'ensemble de votre boutique</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color, href }) => (
          <Link key={label} href={href}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100
              hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className={`w-10 h-10 rounded-xl ${colorMap[color]} flex items-center justify-center mb-3`}>
              <Icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500 mt-0.5">{label}</p>
          </Link>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="font-semibold text-gray-900">Commandes récentes</h2>
          <Link href="/admin/orders" className="text-sm text-blue-500 hover:text-blue-600">
            Voir tout
          </Link>
        </div>
        <div className="divide-y divide-gray-50">
          {recentOrders?.length === 0 && (
            <div className="p-8 text-center text-gray-400 text-sm">
              Aucune commande pour le moment
            </div>
          )}
          {recentOrders?.map((order) => {
            const status = statusLabels[order.status] ?? statusLabels.pending
            return (
              <Link
                key={order.id}
                href={`/admin/orders/${order.id}`}
                className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">{order.order_number}</p>
                  <p className="text-xs text-gray-400">{order.customer_name} · {order.customer_phone}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-block text-xs px-2 py-1 rounded-full font-medium ${status.color}`}>
                    {status.label}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Intl.NumberFormat('fr-FR').format(order.total)} XOF
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <Link href="/admin/products/new"
          className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-100 rounded-xl
            hover:bg-blue-100 transition-colors"
        >
          <Package className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-medium text-blue-700">Nouveau produit</span>
        </Link>
        <Link href="/admin/settings"
          className="flex items-center gap-3 p-4 bg-orange-50 border border-orange-100 rounded-xl
            hover:bg-orange-100 transition-colors"
        >
          <ShoppingCart className="w-5 h-5 text-orange-600" />
          <span className="text-sm font-medium text-orange-700">Paramètres WhatsApp</span>
        </Link>
      </div>
    </div>
  )
}
