'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { ImageUploader } from '@/components/admin/ImageUploader'
import { Save, Trash2, Eye, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'
import type { Product, Category, ProductFormData } from '@/types'
import slugify from 'slugify'
import Link from 'next/link'

interface ProductFormProps {
  product?: Product
  categories: Category[]
}

export function ProductForm({ product, categories }: ProductFormProps) {
  const router = useRouter()
  const supabase = createClient()
  const isNew = !product

  const [form, setForm] = useState<ProductFormData>({
    name: product?.name ?? '',
    slug: product?.slug ?? '',
    description: product?.description ?? '',
    short_description: product?.short_description ?? '',
    price: product?.price?.toString() ?? '',
    compare_price: product?.compare_price?.toString() ?? '',
    category_id: product?.category_id ?? '',
    stock: product?.stock?.toString() ?? '0',
    active: product?.active ?? true,
    featured: product?.featured ?? false,
    meta_title: product?.meta_title ?? '',
    meta_description: product?.meta_description ?? '',
    tags: product?.tags?.join(', ') ?? '',
    images: product?.images ?? [],
  })

  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const handleNameChange = (name: string) => {
    setForm((prev) => ({
      ...prev,
      name,
      slug: isNew
        ? slugify(name, { lower: true, strict: true, locale: 'fr' })
        : prev.slug,
      meta_title: isNew && !prev.meta_title
        ? `${name} | Prud_Store`
        : prev.meta_title,
    }))
  }

  const handleSave = async () => {
    if (!form.name.trim()) {
      toast.error('Le nom du produit est requis')
      return
    }

    setSaving(true)

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      description: form.description || null,
      short_description: form.short_description || null,
      price: form.price ? parseFloat(form.price) : null,
      compare_price: form.compare_price ? parseFloat(form.compare_price) : null,
      category_id: form.category_id || null,
      stock: parseInt(form.stock) || 0,
      active: form.active,
      featured: form.featured,
      images: form.images,
      meta_title: form.meta_title || null,
      meta_description: form.meta_description || null,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
    }

    const { error } = isNew
      ? await supabase.from('products').insert(payload)
      : await supabase.from('products').update(payload).eq('id', product!.id)

    setSaving(false)

    if (error) {
      toast.error('Erreur : ' + error.message)
    } else {
      toast.success(isNew ? 'Produit créé !' : 'Produit mis à jour !')
      router.push('/admin/products')
      router.refresh()
    }
  }

  const handleDelete = async () => {
    if (!confirm('Supprimer ce produit définitivement ?')) return
    setDeleting(true)
    const { error } = await supabase.from('products').delete().eq('id', product!.id)
    setDeleting(false)
    if (error) {
      toast.error('Erreur suppression')
    } else {
      toast.success('Produit supprimé')
      router.push('/admin/products')
      router.refresh()
    }
  }

  const field = (label: string, children: React.ReactNode, hint?: string) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      {children}
      {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
    </div>
  )

  const inputCls = "w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors"
  const textareaCls = `${inputCls} resize-none`

  return (
    <div className="p-5 md:p-8 mt-12 md:mt-0 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Link href="/admin/products"
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              {isNew ? 'Nouveau produit' : 'Modifier le produit'}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!isNew && (
            <Link
              href={`/boutique/${product.slug}`}
              target="_blank"
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-500"
              title="Voir sur le site"
            >
              <Eye className="w-5 h-5" />
            </Link>
          )}
          {!isNew && (
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="p-2 hover:bg-red-50 rounded-xl transition-colors text-red-400 hover:text-red-600"
              title="Supprimer"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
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
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-5">
          {/* Basic info */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
            <h2 className="font-semibold text-gray-900">Informations générales</h2>

            {field('Nom du produit *',
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleNameChange(e.target.value)}
                className={inputCls}
                placeholder="Ex: Cactus Dansant Musical"
              />
            )}

            {field('Slug URL',
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                className={inputCls}
                placeholder="cactus-dansant-musical"
              />,
              '/boutique/' + (form.slug || 'slug-produit')
            )}

            {field('Description courte',
              <textarea
                value={form.short_description}
                onChange={(e) => setForm((p) => ({ ...p, short_description: e.target.value }))}
                className={textareaCls}
                rows={2}
                placeholder="Résumé accrocheur affiché sur les cards produit"
              />
            )}

            {field('Description complète',
              <textarea
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                className={textareaCls}
                rows={6}
                placeholder="Description détaillée du produit..."
              />
            )}

            {field('Tags (séparés par virgule)',
              <input
                type="text"
                value={form.tags}
                onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))}
                className={inputCls}
                placeholder="beauté, soin, tendance"
              />
            )}
          </div>

          {/* Images */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h2 className="font-semibold text-gray-900 mb-4">Photos du produit</h2>
            <ImageUploader
              images={form.images}
              onChange={(images) => setForm((p) => ({ ...p, images }))}
              productSlug={form.slug || 'product'}
              maxImages={6}
            />
          </div>

          {/* SEO */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
            <h2 className="font-semibold text-gray-900">SEO (référencement Google)</h2>

            {field('Titre SEO',
              <input
                type="text"
                value={form.meta_title}
                onChange={(e) => setForm((p) => ({ ...p, meta_title: e.target.value }))}
                className={inputCls}
                placeholder="Titre affiché dans Google"
                maxLength={60}
              />,
              `${form.meta_title.length}/60 caractères`
            )}

            {field('Description SEO',
              <textarea
                value={form.meta_description}
                onChange={(e) => setForm((p) => ({ ...p, meta_description: e.target.value }))}
                className={textareaCls}
                rows={3}
                placeholder="Description affichée dans les résultats Google"
                maxLength={160}
              />,
              `${form.meta_description.length}/160 caractères`
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Status */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
            <h2 className="font-semibold text-gray-900">Statut</h2>

            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="text-sm font-medium text-gray-700">Visible</p>
                <p className="text-xs text-gray-400">Affiché dans la boutique</p>
              </div>
              <button
                onClick={() => setForm((p) => ({ ...p, active: !p.active }))}
                className={`relative w-11 h-6 rounded-full transition-colors ${form.active ? 'bg-green-500' : 'bg-gray-200'}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.active ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="text-sm font-medium text-gray-700">⭐ À la une</p>
                <p className="text-xs text-gray-400">Mis en avant en homepage</p>
              </div>
              <button
                onClick={() => setForm((p) => ({ ...p, featured: !p.featured }))}
                className={`relative w-11 h-6 rounded-full transition-colors ${form.featured ? 'bg-orange-400' : 'bg-gray-200'}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.featured ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </label>
          </div>

          {/* Pricing */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
            <h2 className="font-semibold text-gray-900">Prix & Stock</h2>

            {field('Prix (XOF)',
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
                className={inputCls}
                placeholder="Ex: 5000"
                min="0"
              />,
              'Laisser vide = "Prix sur demande"'
            )}

            {field('Prix barré (XOF)',
              <input
                type="number"
                value={form.compare_price}
                onChange={(e) => setForm((p) => ({ ...p, compare_price: e.target.value }))}
                className={inputCls}
                placeholder="Ancien prix"
                min="0"
              />
            )}

            {field('Stock',
              <input
                type="number"
                value={form.stock}
                onChange={(e) => setForm((p) => ({ ...p, stock: e.target.value }))}
                className={inputCls}
                min="0"
              />
            )}
          </div>

          {/* Category */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h2 className="font-semibold text-gray-900 mb-4">Catégorie</h2>

            <select
              value={form.category_id}
              onChange={(e) => setForm((p) => ({ ...p, category_id: e.target.value }))}
              className={inputCls}
            >
              <option value="">— Choisir une catégorie —</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
