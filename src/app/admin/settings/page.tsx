'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Save, Phone, Globe, ShoppingBag, Search, Megaphone, CreditCard } from 'lucide-react'
import toast from 'react-hot-toast'

const GROUPS = [
  { key: 'general', label: '🏪 Boutique', icon: ShoppingBag },
  { key: 'contact', label: '📞 Contact', icon: Phone },
  { key: 'social', label: '🌐 Réseaux sociaux', icon: Globe },
  { key: 'orders', label: '💬 WhatsApp Commandes', icon: Phone },
  { key: 'seo', label: '🔍 SEO', icon: Search },
  { key: 'announcement', label: '📣 Bannière annonce', icon: Megaphone },
  { key: 'tiktok', label: '🎵 TikTok Shop', icon: Globe },
  { key: 'payment', label: '💳 KKiaPay (futur)', icon: CreditCard },
  { key: 'homepage', label: '🏠 Homepage', icon: ShoppingBag },
  { key: 'delivery', label: '🚚 Livraison', icon: Globe },
]

type SettingsMap = Record<string, string>

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SettingsMap>({})
  const [original, setOriginal] = useState<SettingsMap>({})
  const [meta, setMeta] = useState<Record<string, { type: string; label: string; group_name: string }>>({})
  const [activeGroup, setActiveGroup] = useState('general')
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.from('site_settings').select('*')
      if (!data) return
      const map: SettingsMap = {}
      const metaMap: Record<string, { type: string; label: string; group_name: string }> = {}
      for (const row of data) {
        map[row.key] = row.value ?? ''
        metaMap[row.key] = { type: row.type, label: row.label, group_name: row.group_name }
      }
      setSettings(map)
      setOriginal(map)
      setMeta(metaMap)
      setLoading(false)
    }
    load()
  }, [])

  const handleSave = async () => {
    setSaving(true)
    const changed = Object.entries(settings).filter(([k, v]) => v !== original[k])

    for (const [key, value] of changed) {
      await supabase.from('site_settings').update({ value }).eq('key', key)
    }

    setOriginal({ ...settings })
    setSaving(false)
    toast.success(`${changed.length} paramètre(s) mis à jour !`)
  }

  const groupSettings = Object.entries(meta)
    .filter(([, m]) => m.group_name === activeGroup)

  const inputCls = "w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors"

  const renderInput = (key: string, type: string) => {
    if (type === 'boolean') {
      const val = settings[key] === 'true'
      return (
        <button
          onClick={() => setSettings((p) => ({ ...p, [key]: val ? 'false' : 'true' }))}
          className={`relative w-11 h-6 rounded-full transition-colors ${val ? 'bg-green-500' : 'bg-gray-200'}`}
        >
          <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${val ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
      )
    }

    if (type === 'json' || key.includes('template') || key.includes('description')) {
      return (
        <textarea
          value={settings[key] ?? ''}
          onChange={(e) => setSettings((p) => ({ ...p, [key]: e.target.value }))}
          className={`${inputCls} resize-none`}
          rows={key.includes('template') ? 6 : 3}
        />
      )
    }

    return (
      <input
        type="text"
        value={settings[key] ?? ''}
        onChange={(e) => setSettings((p) => ({ ...p, [key]: e.target.value }))}
        className={inputCls}
      />
    )
  }

  if (loading) return (
    <div className="p-8 mt-12 md:mt-0 flex items-center justify-center h-64">
      <div className="text-gray-400">Chargement...</div>
    </div>
  )

  return (
    <div className="p-5 md:p-8 mt-12 md:mt-0">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Paramètres</h1>
          <p className="text-gray-500 text-sm mt-1">Tout configurer sans toucher au code</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white
            rounded-xl font-medium text-sm hover:bg-blue-700 transition-colors
            disabled:opacity-50 shadow-sm"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Sauvegarde...' : 'Sauvegarder'}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Group nav */}
        <div className="md:w-52 flex-shrink-0">
          <nav className="space-y-1 md:sticky md:top-4">
            {GROUPS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveGroup(key)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors
                  ${activeGroup === key
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                  }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>

        {/* Settings form */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-5">
            <h2 className="font-semibold text-gray-900 text-lg">
              {GROUPS.find((g) => g.key === activeGroup)?.label}
            </h2>

            {groupSettings.length === 0 && (
              <p className="text-gray-400 text-sm">Aucun paramètre dans ce groupe.</p>
            )}

            {groupSettings.map(([key, { type, label }]) => (
              <div key={key}>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-semibold text-gray-700">
                    {label || key}
                  </label>
                  {type === 'boolean' && renderInput(key, type)}
                </div>
                {type !== 'boolean' && renderInput(key, type)}
                <p className="text-xs text-gray-400 mt-1 font-mono">{key}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
