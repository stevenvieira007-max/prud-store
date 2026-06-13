import imageCompression from 'browser-image-compression'
import { createClient } from '@/lib/supabase/client'
import type { CompressionStats, ImageUploadResult } from '@/types'

const COMPRESSION_OPTIONS = {
  maxSizeMB: 0.8,           // 800KB max
  maxWidthOrHeight: 1200,   // 1200px max
  useWebWorker: true,
  fileType: 'image/webp',
  initialQuality: 0.8,
}

export async function compressImage(
  file: File,
  onProgress?: (progress: number) => void
): Promise<{ compressed: File; stats: CompressionStats }> {
  const originalSize = file.size

  const compressed = await imageCompression(file, {
    ...COMPRESSION_OPTIONS,
    onProgress,
  })

  const stats: CompressionStats = {
    originalSize,
    compressedSize: compressed.size,
    ratio: Math.round((1 - compressed.size / originalSize) * 100),
  }

  return { compressed, stats }
}

export async function uploadProductImage(
  file: File,
  productSlug: string,
  onProgress?: (stage: 'compressing' | 'uploading', progress: number) => void
): Promise<ImageUploadResult> {
  const supabase = createClient()

  // Step 1: Compress
  onProgress?.('compressing', 0)
  const { compressed } = await compressImage(file, (p) => {
    onProgress?.('compressing', p)
  })

  // Step 2: Upload
  onProgress?.('uploading', 0)
  const timestamp = Date.now()
  const fileName = `${productSlug}-${timestamp}.webp`
  const filePath = `products/${fileName}`

  const { data, error } = await supabase.storage
    .from('product-images')
    .upload(filePath, compressed, {
      contentType: 'image/webp',
      upsert: false,
    })

  if (error) throw new Error(`Upload failed: ${error.message}`)

  onProgress?.('uploading', 100)

  const { data: { publicUrl } } = supabase.storage
    .from('product-images')
    .getPublicUrl(filePath)

  return { url: publicUrl, path: filePath }
}

export async function deleteProductImage(path: string): Promise<void> {
  const supabase = createClient()
  const { error } = await supabase.storage.from('product-images').remove([path])
  if (error) throw new Error(`Delete failed: ${error.message}`)
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export function extractPathFromUrl(url: string): string {
  // Extract storage path from Supabase public URL
  const match = url.match(/product-images\/(.+)$/)
  return match ? match[1] : ''
}
