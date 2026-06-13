'use client'

import { useState, useRef, useCallback } from 'react'
import { Upload, X, ImagePlus, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'
import {
  uploadProductImage,
  deleteProductImage,
  formatFileSize,
  extractPathFromUrl,
} from '@/lib/image-upload'
import type { CompressionStats } from '@/types'

interface ImageUploaderProps {
  images: string[]
  onChange: (images: string[]) => void
  productSlug: string
  maxImages?: number
}

interface UploadingFile {
  id: string
  name: string
  stage: 'compressing' | 'uploading' | 'done' | 'error'
  progress: number
  stats?: CompressionStats
  originalSize?: number
  error?: string
}

export function ImageUploader({
  images,
  onChange,
  productSlug,
  maxImages = 6,
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState<UploadingFile[]>([])
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const processFiles = useCallback(
    async (files: FileList | File[]) => {
      const fileArray = Array.from(files)
      const remaining = maxImages - images.length
      const toProcess = fileArray.slice(0, remaining)

      if (toProcess.length === 0) return

      const newUploading: UploadingFile[] = toProcess.map((f) => ({
        id: Math.random().toString(36).slice(2),
        name: f.name,
        stage: 'compressing',
        progress: 0,
        originalSize: f.size,
      }))

      setUploading((prev) => [...prev, ...newUploading])

      const results: string[] = []

      for (let i = 0; i < toProcess.length; i++) {
        const file = toProcess[i]
        const uploadItem = newUploading[i]

        try {
          const result = await uploadProductImage(
            file,
            productSlug || 'product',
            (stage, progress) => {
              setUploading((prev) =>
                prev.map((u) =>
                  u.id === uploadItem.id
                    ? { ...u, stage, progress }
                    : u
                )
              )
            }
          )

          results.push(result.url)

          setUploading((prev) =>
            prev.map((u) =>
              u.id === uploadItem.id
                ? { ...u, stage: 'done', progress: 100 }
                : u
            )
          )
        } catch (err) {
          setUploading((prev) =>
            prev.map((u) =>
              u.id === uploadItem.id
                ? {
                    ...u,
                    stage: 'error',
                    error: err instanceof Error ? err.message : 'Erreur upload',
                  }
                : u
            )
          )
        }
      }

      if (results.length > 0) {
        onChange([...images, ...results])
      }

      // Clean done items after 3s
      setTimeout(() => {
        setUploading((prev) => prev.filter((u) => u.stage !== 'done'))
      }, 3000)
    },
    [images, onChange, productSlug, maxImages]
  )

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      processFiles(e.target.files)
      e.target.value = ''
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    if (e.dataTransfer.files?.length) processFiles(e.dataTransfer.files)
  }

  const removeImage = async (url: string, index: number) => {
    try {
      const path = extractPathFromUrl(url)
      if (path) await deleteProductImage(path)
    } catch {}
    const newImages = images.filter((_, i) => i !== index)
    onChange(newImages)
  }

  const canAddMore = images.length < maxImages

  return (
    <div className="space-y-3">
      {/* Upload zone */}
      {canAddMore && (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`
            relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer
            transition-all duration-200 select-none
            ${dragOver
              ? 'border-orange-400 bg-orange-50'
              : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
            }
          `}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFileInput}
          />
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <ImagePlus className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700">
                Appuyer pour ajouter des photos
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Depuis votre galerie ou appareil photo
              </p>
              <p className="text-xs text-gray-400">
                {images.length}/{maxImages} photos • Compression auto WebP
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Progress items */}
      {uploading.length > 0 && (
        <div className="space-y-2">
          {uploading.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border"
            >
              <div className="flex-shrink-0">
                {item.stage === 'error' ? (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                ) : item.stage === 'done' ? (
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                ) : (
                  <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-xs font-medium text-gray-600 truncate">
                    {item.name}
                  </p>
                  <span className="text-xs text-gray-400 ml-2">
                    {item.stage === 'compressing' && 'Compression...'}
                    {item.stage === 'uploading' && 'Upload...'}
                    {item.stage === 'done' && '✓ Terminé'}
                    {item.stage === 'error' && 'Erreur'}
                  </span>
                </div>
                {item.stage !== 'error' && item.stage !== 'done' && (
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all duration-300"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                )}
                {item.stage === 'error' && (
                  <p className="text-xs text-red-500">{item.error}</p>
                )}
                {item.originalSize && (
                  <p className="text-xs text-gray-400 mt-0.5">
                    Original : {formatFileSize(item.originalSize)}
                  </p>
                )}
              </div>
              {item.stage === 'error' && (
                <button
                  onClick={() => setUploading((prev) => prev.filter((u) => u.id !== item.id))}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Image grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {images.map((url, index) => (
            <div key={url} className="relative group aspect-square">
              <img
                src={url}
                alt={`Image ${index + 1}`}
                className="w-full h-full object-cover rounded-lg border border-gray-200"
              />
              <button
                onClick={() => removeImage(url, index)}
                className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full
                  flex items-center justify-center opacity-0 group-hover:opacity-100
                  transition-opacity shadow-md"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              {index === 0 && (
                <span className="absolute bottom-1 left-1 text-xs bg-black/60 text-white
                  px-1.5 py-0.5 rounded text-[10px]">
                  Principale
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {!canAddMore && (
        <p className="text-xs text-center text-gray-400">
          Maximum {maxImages} photos atteint
        </p>
      )}
    </div>
  )
}
