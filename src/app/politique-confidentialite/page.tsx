import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de Confidentialité',
  robots: 'noindex',
}

export default async function PolitiquePage() {
  const supabase = await createClient()
  const { data: page } = await supabase
    .from('pages_content').select('*').eq('slug', 'politique-confidentialite').single()
  if (!page) notFound()

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">{page.title}</h1>
      <div
        className="prose prose-gray max-w-none text-sm leading-relaxed"
        dangerouslySetInnerHTML={{ __html: page.content ?? '' }}
      />
      <p className="text-xs text-gray-400 mt-12">Dernière mise à jour : {new Date(page.updated_at).toLocaleDateString('fr-FR')}</p>
    </div>
  )
}
