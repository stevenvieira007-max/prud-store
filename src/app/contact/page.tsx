import { getSettings } from '@/lib/settings'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contactez Prud_Store via WhatsApp, email ou visitez-nous.',
}

export default async function ContactPage() {
  const settings = await getSettings()

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Nous contacter</h1>
      <p className="text-gray-500 mb-10">
        Nous sommes disponibles pour répondre à vos questions et prendre vos commandes.
      </p>

      <div className="space-y-4">
        {(settings.contact_whatsapp as string) && (
          <a
            href={`https://wa.me/${(settings.contact_whatsapp as string).replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 bg-green-50 border border-green-100 rounded-2xl
              hover:bg-green-100 transition-colors group"
          >
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              💬
            </div>
            <div>
              <p className="font-semibold text-gray-900">WhatsApp</p>
              <p className="text-sm text-green-600">{settings.contact_whatsapp as string}</p>
              <p className="text-xs text-gray-400 mt-0.5">Réponse rapide · Commandes & questions</p>
            </div>
          </a>
        )}

        {(settings.contact_email as string) && (
          <a
            href={`mailto:${settings.contact_email}`}
            className="flex items-center gap-4 p-5 bg-blue-50 border border-blue-100 rounded-2xl
              hover:bg-blue-100 transition-colors"
          >
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              ✉️
            </div>
            <div>
              <p className="font-semibold text-gray-900">Email</p>
              <p className="text-sm text-blue-600">{settings.contact_email as string}</p>
            </div>
          </a>
        )}

        {(settings.contact_address as string) && (
          <div className="flex items-center gap-4 p-5 bg-gray-50 border border-gray-100 rounded-2xl">
            <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              📍
            </div>
            <div>
              <p className="font-semibold text-gray-900">Adresse</p>
              <p className="text-sm text-gray-600">{settings.contact_address as string}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
