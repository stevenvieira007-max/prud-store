import { createClient } from '@/lib/supabase/server'
import { formatPrice } from '@/lib/settings'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import type { Product } from '@/types'

interface Props { params: { slug: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = await createClient()
  const { data: cat } = await supabase.from('categories').select('*').eq('slug', params.slug).single()
  if (!cat) return {}
  return {
    title: `${cat.name} — Prud_Store`,
    description: cat.description || `Découvrez notre sélection ${cat.name} sur Prud_Store.`,
  }
}

export default async function CategoryPage({ params }: Props) {
  const supabase = await createClient()

  const { data: category } = await supabase
    .from('categories').select('*').eq('slug', params.slug).eq('active', true).single()
  if (!category) notFound()

  const { data: products } = await supabase
    .from('products')
    .select('*')
    .eq('active', true)
    .eq('category_id', category.id)
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <nav className="text-xs text-gray-400 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-gray-700">Accueil</Link>
        <span>/</span>
        <Link href="/boutique" className="hover:text-gray-700">Boutique</Link>
        <span>/</span>
        <span className="text-gray-600">{category.name}</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          {category.icon} {category.name}
        </h1>
        {category.description && (
          <p className="text-gray-500 mt-2">{category.description}</p>
        )}
        <p className="text-sm text-gray-400 mt-1">{products?.length ?? 0} produit(s)</p>
      </div>

      {products?.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-3">📦</p>
          <p>Aucun produit dans cette catégorie pour l'instant</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products?.map((product: Product) => (
            <Link key={product.id} href={`/boutique/${product.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-200">
              <div className="aspect-square bg-gray-50 overflow-hidden">
                {product.images[0] ? (
                  <img src={product.images[0]} alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-4xl text-gray-200">🛍️</div>
                )}
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-gray-800 line-clamp-2 mb-1.5 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </p>
                <span className="text-base font-bold text-blue-600">{formatPrice(product.price)}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
