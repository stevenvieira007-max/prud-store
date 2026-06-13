import { createClient } from '@/lib/supabase/server'
import { ProductForm } from '@/components/admin/ProductForm'
import { notFound } from 'next/navigation'

export const metadata = { title: 'Modifier produit | Admin Prud_Store' }

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  const [{ data: product }, { data: categories }] = await Promise.all([
    supabase.from('products').select('*').eq('id', params.id).single(),
    supabase.from('categories').select('*').order('sort_order'),
  ])

  if (!product) notFound()

  return <ProductForm product={product} categories={categories ?? []} />
}
