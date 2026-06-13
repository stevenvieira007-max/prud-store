import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import OrderStatusUpdater from '@/components/admin/OrderStatusUpdater'
import { formatPrice } from '@/lib/settings'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  pending: { label: 'En attente', color: 'bg-yellow-100 text-yellow-700' },
  confirmed: { label: 'Confirmée', color: 'bg-blue-100 text-blue-700' },
  shipped: { label: 'Expédiée', color: 'bg-purple-100 text-purple-700' },
  delivered: { label: 'Livrée', color: 'bg-green-100 text-green-700' },
  cancelled: { label: 'Annulée', color: 'bg-red-100 text-red-700' },
}

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()
  const { data: order } = await supabase.from('orders').select('*').eq('id', params.id).single()
  if (!order) notFound()

  const status = STATUS_MAP[order.status] ?? STATUS_MAP.pending

  return (
    <div className="p-6 md:p-8 mt-12 md:mt-0 max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin/orders" className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">{order.order_number}</h1>
          <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full mt-1 ${status.color}`}>
            {status.label}
          </span>
        </div>
      </div>

      <div className="grid gap-5">
        {/* Customer */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-4">Client</h2>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div><p className="text-gray-400 text-xs">Nom</p><p className="font-medium">{order.customer_name}</p></div>
            <div><p className="text-gray-400 text-xs">Téléphone</p>
              <a href={`https://wa.me/${order.customer_phone.replace(/\D/g, '')}`} target="_blank"
                className="font-medium text-green-600 hover:underline">{order.customer_phone}</a>
            </div>
            {order.customer_email && <div><p className="text-gray-400 text-xs">Email</p><p className="font-medium">{order.customer_email}</p></div>}
            {order.customer_address && <div><p className="text-gray-400 text-xs">Adresse</p><p className="font-medium">{order.customer_address}</p></div>}
          </div>
        </div>

        {/* Items */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-4">Articles commandés</h2>
          <div className="space-y-3">
            {order.items?.map((item: any, i: number) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                  {item.product_image && <img src={item.product_image} alt={item.product_name} className="w-full h-full object-cover" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{item.product_name}</p>
                  <p className="text-xs text-gray-400">x{item.quantity} × {formatPrice(item.price)}</p>
                </div>
                <span className="font-bold text-sm text-gray-900">{formatPrice(item.subtotal)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between items-center">
            <span className="font-bold text-gray-900">Total</span>
            <span className="text-lg font-black text-blue-600">{formatPrice(order.total)}</span>
          </div>
        </div>

        {/* Status updater */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-4">Mettre à jour le statut</h2>
          <OrderStatusUpdater orderId={order.id} currentStatus={order.status} />
        </div>

        {order.notes && (
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
            <h2 className="font-semibold text-amber-800 mb-2">Notes client</h2>
            <p className="text-sm text-amber-700">{order.notes}</p>
          </div>
        )}
      </div>
    </div>
  )
}
