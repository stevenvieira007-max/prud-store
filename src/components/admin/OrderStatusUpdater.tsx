'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

const STATUSES = [
  { value: 'pending', label: '⏳ En attente' },
  { value: 'confirmed', label: '✅ Confirmée' },
  { value: 'shipped', label: '🚚 Expédiée' },
  { value: 'delivered', label: '📦 Livrée' },
  { value: 'cancelled', label: '❌ Annulée' },
]

export default function OrderStatusUpdater({
  orderId,
  currentStatus,
}: {
  orderId: string
  currentStatus: string
}) {
  const [status, setStatus] = useState(currentStatus)
  const [saving, setSaving] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  const handleUpdate = async () => {
    setSaving(true)
    const { error } = await supabase.from('orders').update({ status }).eq('id', orderId)
    setSaving(false)
    if (error) {
      toast.error('Erreur mise à jour')
    } else {
      toast.success('Statut mis à jour !')
      router.refresh()
    }
  }

  return (
    <div className="flex items-center gap-3">
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="flex-1 px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm
          focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
      >
        {STATUSES.map(({ value, label }) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
      <button
        onClick={handleUpdate}
        disabled={saving || status === currentStatus}
        className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm
          rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {saving ? '...' : 'Mettre à jour'}
      </button>
    </div>
  )
}
