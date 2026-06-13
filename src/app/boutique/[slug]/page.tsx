import { createClient } from '@/lib/supabase/server'
import { getSettings, formatPrice, buildWhatsAppOrderUrl } from '@/lib/settings'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import AddToCartButton from '@/components/shop/AddToCartButton'

interface Props { params: { slug: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = await createClient()
  const { data: product } = await supabase
    .from('products')
    .select('name, meta_title, meta_description, images, short_description')
    .eq('slug', params.slug)
    .single()

  if (!product) return {}

  return {
    title: product.meta_title || product.name,
    description: product.meta_description || product.short_description,
    openGraph: {
      title: product.meta_title || product.name,
      description: product.meta_description || product.short_description || '',
      images: product.images?.[0] ? [product.images[0]] : [],
      type: 'website',
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const supabase = await createClient()
  const settings = await getSettings()

  const { data: product } = await supabase
    .from('products')
    .select('*, category:categories(name, slug)')
    .eq('slug', params.slug)
    .eq('active', true)
    .single()

  if (!product) notFound()

  const { data: related } = await supabase
    .from('products')
    .select('id, name, slug, images, price')
    .eq('active', true)
    .eq('category_id', product.category_id)
    .neq('id', product.id)
    .limit(4)

  const waUrl = buildWhatsAppOrderUrl(
    settings.whatsapp_order_template as string,
    settings.contact_whatsapp as string,
    [{ name: product.name, quantity: 1, price: product.price ?? 0 }],
    product.price ?? 0,
    { name: 'Client', address: '...' }
  )

  // Schema.org JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images,
    offers: product.price ? {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'XOF',
      availability: product.stock > 0
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    } : undefined,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-gray-400 mb-6 flex items-center gap-2">
          <a href="/" className="hover:text-gray-700">Accueil</a>
          <span>/</span>
          <a href="/boutique" className="hover:text-gray-700">Boutique</a>
          {product.category && (
            <>
              <span>/</span>
              <a href={`/categorie/${product.category.slug}`} className="hover:text-gray-700">
                {product.category.name}
              </a>
            </>
          )}
          <span>/</span>
          <span className="text-gray-600 truncate max-w-[150px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Images */}
          <div className="space-y-3">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
              {product.images[0] ? (
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-6xl text-gray-200">
                  🛍️
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.slice(1).map((img: string, i: number) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
                    <img src={img} alt={`${product.name} ${i + 2}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            {product.category && (
              <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
                {product.category.name}
              </span>
            )}

            <h1 className="text-2xl font-bold text-gray-900 mb-3">{product.name}</h1>

            {product.short_description && (
              <p className="text-gray-600 mb-4">{product.short_description}</p>
            )}

            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-black text-blue-600">
                {formatPrice(product.price)}
              </span>
              {product.compare_price && (
                <span className="text-lg text-gray-400 line-through">
                  {formatPrice(product.compare_price)}
                </span>
              )}
              {product.compare_price && product.price && (
                <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                  -{Math.round((1 - product.price / product.compare_price) * 100)}%
                </span>
              )}
            </div>

            {/* Stock */}
            <div className="mb-6">
              {product.stock > 0 ? (
                <span className="flex items-center gap-2 text-sm text-green-600">
                  <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                  En stock ({product.stock} disponible{product.stock > 1 ? 's' : ''})
                </span>
              ) : (
                <span className="flex items-center gap-2 text-sm text-red-500">
                  <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
                  Rupture de stock
                </span>
              )}
            </div>

            {/* CTA buttons */}
            <div className="space-y-3">
              <AddToCartButton product={product} />

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3.5 bg-green-500
                  hover:bg-green-600 text-white font-bold rounded-2xl transition-colors shadow-sm"
              >
                💬 Commander via WhatsApp
              </a>
            </div>

            {/* Description */}
            {product.description && (
              <div className="mt-8 pt-8 border-t border-gray-100">
                <h2 className="font-semibold text-gray-900 mb-3">Description</h2>
                <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
                  {product.description}
                </div>
              </div>
            )}

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {product.tags.map((tag: string) => (
                  <span key={tag} className="text-xs text-gray-500 bg-gray-100 px-2.5 py-1 rounded-lg">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {related && related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Produits similaires</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p: any) => (
                <a key={p.id} href={`/boutique/${p.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-all"
                >
                  <div className="aspect-square bg-gray-50">
                    {p.images[0] && (
                      <img src={p.images[0]} alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-semibold text-gray-700 line-clamp-2">{p.name}</p>
                    <p className="text-sm font-bold text-blue-600 mt-1">{formatPrice(p.price)}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
