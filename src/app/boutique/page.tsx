import { createClient } from '@/lib/supabase/server'
import { formatPrice } from '@/lib/settings'
import Link from 'next/link'
import type { Metadata } from 'next'
import type { Product, Category } from '@/types'

export const metadata: Metadata = {
  title: 'Boutique — Tous nos produits',
  description: 'Découvrez tous nos produits tendances.',
}

interface Props {
  searchParams: Promise<{ cat?: string; sort?: string }>
}

export default async function BoutiquePage({ searchParams }: Props) {
  const params = await searchParams
  const supabase = await createClient()

  const { data: categories } = await supabase
    .from('categories').select('*').eq('active', true).order('sort_order')

  let query = supabase
    .from('products').select('*, category:categories(name, slug)').eq('active', true)

  if (params.cat) {
    const cat = categories?.find((c: Category) => c.slug === params.cat)
    if (cat) query = query.eq('category_id', cat.id)
  }

  const sort = params.sort ?? 'newest'
  if (sort === 'price_asc') query = query.order('price', { ascending: true, nullsFirst: false })
  else if (sort === 'price_desc') query = query.order('price', { ascending: false, nullsFirst: false })
  else if (sort === 'name') query = query.order('name')
  else query = query.order('created_at', { ascending: false })

  const { data: products } = await query
  const activeCategory = categories?.find((c: Category) => c.slug === params.cat)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          {activeCategory ? `${activeCategory.icon} ${activeCategory.name}` : '🛍️ Tous les produits'}
        </h1>
        <p className="text-gray-500 text-sm mt-1">{products?.length ?? 0} produit(s)</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="md:w-56 flex-shrink-0">
          <div className="mb-6">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Catégories</h3>
            <div className="space-y-1">
              <Link href="/boutique"
                className={`block px-3 py-2 rounded-xl text-sm transition-colors ${!params.cat ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                Tout voir
              </Link>
              {categories?.map((cat: Category) => (
                <Link key={cat.id} href={`/boutique?cat=${cat.slug}`}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors ${params.cat === cat.slug ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                  <span>{cat.icon}</span><span>{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Trier par</h3>
            <div className="space-y-1">
              {[
                { value: 'newest', label: 'Plus récents' },
                { value: 'price_asc', label: 'Prix croissant' },
                { value: 'price_desc', label: 'Prix décroissant' },
                { value: 'name', label: 'Nom A-Z' },
              ].map(({ value, label }) => (
                <Link key={value} href={`/boutique?${params.cat ? `cat=${params.cat}&` : ''}sort=${value}`}
                  className={`block px-3 py-2 rounded-xl text-sm transition-colors ${sort === value ? 'bg-gray-100 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </aside>

        <div className="flex-1">
          {products?.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-4xl mb-3">🔍</p>
              <p>Aucun produit trouvé</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {products?.map((product: Product) => (
                <Link key={product.id} href={`/boutique/${product.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all">
                  <div className="aspect-square bg-gray-50 overflow-hidden">
                    {product.images[0] ? (
                      <img src={product.images[0]} alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl text-gray-200">🛍️</div>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold text-gray-800 line-clamp-2 mb-1">{product.name}</p>
                    <span className="text-base font-bold text-blue-600">{formatPrice(product.price)}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
