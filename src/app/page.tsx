import { createClient } from '@/lib/supabase/server'
import { getSettings, formatPrice } from '@/lib/settings'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import type { Product, Category } from '@/types'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings()
  return {
    title: settings.seo_title as string,
    description: settings.seo_description as string,
    openGraph: {
      title: settings.seo_title as string,
      description: settings.seo_description as string,
      images: settings.seo_og_image ? [settings.seo_og_image as string] : [],
      type: 'website',
    },
  }
}

export default async function HomePage() {
  const supabase = await createClient()
  const settings = await getSettings()

  const [
    { data: featuredProducts },
    { data: categories },
    { data: newProducts },
  ] = await Promise.all([
    supabase
      .from('products')
      .select('*, category:categories(name, slug)')
      .eq('active', true)
      .eq('featured', true)
      .order('created_at', { ascending: false })
      .limit(8),
    supabase
      .from('categories')
      .select('*')
      .eq('active', true)
      .order('sort_order'),
    supabase
      .from('products')
      .select('*, category:categories(name, slug)')
      .eq('active', true)
      .order('created_at', { ascending: false })
      .limit(4),
  ])

  const whatsapp = settings.contact_whatsapp as string

  return (
    <div className="min-h-screen bg-white">
      {/* Announcement bar */}
      {settings.announcement_enabled && (
        <div
          className="text-white text-center py-2 px-4 text-sm font-medium"
          style={{ backgroundColor: settings.announcement_color as string }}
        >
          {settings.announcement_text as string}
        </div>
      )}

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block px-3 py-1 bg-orange-400/20 text-orange-300 text-xs font-semibold rounded-full mb-4 tracking-wide uppercase">
              ✨ Nouvelles tendances disponibles
            </span>
            <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4">
              {settings.homepage_hero_title as string}
            </h1>
            <p className="text-slate-300 text-lg mb-8 max-w-lg">
              {settings.homepage_hero_subtitle as string}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <Link
                href="/boutique"
                className="px-8 py-3.5 bg-orange-400 hover:bg-orange-500 text-white font-bold rounded-2xl
                  transition-all duration-200 shadow-lg shadow-orange-400/30 text-center"
              >
                {settings.homepage_hero_cta_text as string}
              </Link>
              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3.5 border border-white/20 hover:bg-white/10 text-white font-semibold
                    rounded-2xl transition-all duration-200 text-center"
                >
                  💬 Commander via WhatsApp
                </a>
              )}
            </div>
          </div>
          {(settings.homepage_hero_image as string) && (
            <div className="flex-1 flex justify-center">
              <img
                src={settings.homepage_hero_image as string}
                alt="Hero"
                className="max-w-xs md:max-w-sm rounded-3xl shadow-2xl object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* Categories */}
      {categories && categories.length > 0 && (
        <section className="py-14 px-4 max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Nos catégories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {(categories as Category[]).map((cat) => (
              <Link
                key={cat.id}
                href={`/categorie/${cat.slug}`}
                className="group flex flex-col items-center p-5 rounded-2xl bg-gray-50
                  hover:bg-blue-50 border border-gray-100 hover:border-blue-200
                  transition-all duration-200 hover:shadow-md"
              >
                <span className="text-3xl mb-2">{cat.icon}</span>
                <span className="text-sm font-semibold text-gray-800 group-hover:text-blue-700 text-center">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured products */}
      {featuredProducts && featuredProducts.length > 0 && (
        <section className="py-14 px-4 max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">⭐ Produits à la une</h2>
            <Link href="/boutique" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Voir tout →
            </Link>
          </div>
          <ProductGrid products={featuredProducts as Product[]} />
        </section>
      )}

      {/* New arrivals */}
      {newProducts && newProducts.length > 0 && (
        <section className="py-14 px-4 max-w-6xl mx-auto bg-gray-50 rounded-3xl">
          <div className="flex items-center justify-between mb-8 px-2">
            <h2 className="text-2xl font-bold text-gray-900">🔥 Nouveautés</h2>
            <Link href="/boutique" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Tout voir →
            </Link>
          </div>
          <ProductGrid products={newProducts as Product[]} />
        </section>
      )}

      {/* WhatsApp CTA */}
      {whatsapp && (
        <section className="py-16 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-3xl p-10 shadow-xl shadow-green-500/20">
              <p className="text-4xl mb-4">💬</p>
              <h2 className="text-2xl font-bold text-white mb-3">Commandez facilement</h2>
              <p className="text-green-100 mb-6">
                Envoyez-nous votre commande directement sur WhatsApp — rapide, simple et sécurisé
              </p>
              <a
                href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3.5 bg-white text-green-600 font-bold rounded-2xl
                  hover:bg-green-50 transition-colors shadow-md"
              >
                Ouvrir WhatsApp
              </a>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

// Product card grid
function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/boutique/${product.slug}`}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100
        hover:shadow-lg hover:border-gray-200 transition-all duration-200"
    >
      <div className="aspect-square bg-gray-50 overflow-hidden">
        {product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-200 text-4xl">
            🛍️
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-1.5 group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-base font-bold text-blue-600">
            {formatPrice(product.price)}
          </span>
          {product.compare_price && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.compare_price)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
