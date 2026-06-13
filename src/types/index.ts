// ============================================
// PRUD_STORE - Types TypeScript
// ============================================

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  icon: string | null
  sort_order: number
  active: boolean
  created_at: string
  updated_at: string
  products?: Product[]
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  short_description: string | null
  price: number | null
  compare_price: number | null
  images: string[]
  category_id: string | null
  stock: number
  active: boolean
  featured: boolean
  meta_title: string | null
  meta_description: string | null
  tags: string[]
  created_at: string
  updated_at: string
  category?: Category
}

export interface Order {
  id: string
  order_number: string
  customer_name: string
  customer_phone: string
  customer_email: string | null
  customer_address: string | null
  items: OrderItem[]
  subtotal: number
  total: number
  status: OrderStatus
  payment_method: 'whatsapp' | 'kkiapay'
  payment_status: 'pending' | 'paid' | 'failed'
  notes: string | null
  created_at: string
  updated_at: string
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderItem {
  product_id: string
  product_name: string
  product_image: string
  price: number
  quantity: number
  subtotal: number
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface SiteSetting {
  id: string
  key: string
  value: string | null
  type: 'text' | 'json' | 'boolean' | 'image'
  label: string | null
  group_name: string
  updated_at: string
}

export interface SiteSettings {
  // General
  shop_name: string
  shop_slogan: string
  shop_description: string
  shop_logo: string
  shop_favicon: string
  // Contact
  contact_whatsapp: string
  contact_email: string
  contact_address: string
  contact_city: string
  // Social
  social_facebook: string
  social_instagram: string
  social_tiktok: string
  social_youtube: string
  social_whatsapp_channel: string
  // TikTok
  tiktok_shop_enabled: boolean
  tiktok_pixel_id: string
  tiktok_shop_url: string
  // SEO
  seo_title: string
  seo_description: string
  seo_og_image: string
  seo_google_analytics: string
  // Orders
  whatsapp_order_template: string
  // Delivery
  delivery_enabled: boolean
  delivery_free_from: number
  delivery_price: number
  // KKiaPay
  kkiapay_enabled: boolean
  kkiapay_public_key: string
  kkiapay_sandbox: boolean
  // Announcement
  announcement_enabled: boolean
  announcement_text: string
  announcement_color: string
  // Homepage
  homepage_hero_title: string
  homepage_hero_subtitle: string
  homepage_hero_cta_text: string
  homepage_hero_image: string
  homepage_featured_products: string[]
  [key: string]: string | boolean | number | string[]
}

export interface PageContent {
  id: string
  slug: string
  title: string
  content: string | null
  meta_title: string | null
  meta_description: string | null
  updated_at: string
}

export interface Banner {
  id: string
  title: string | null
  subtitle: string | null
  image: string | null
  link: string | null
  position: 'hero' | 'top' | 'middle' | 'popup'
  active: boolean
  sort_order: number
  created_at: string
}

// Admin
export interface AdminUser {
  id: string
  email: string
}

// Image upload
export interface ImageUploadResult {
  url: string
  path: string
}

export interface CompressionStats {
  originalSize: number
  compressedSize: number
  ratio: number
}

// Forms
export interface ProductFormData {
  name: string
  slug: string
  description: string
  short_description: string
  price: string
  compare_price: string
  category_id: string
  stock: string
  active: boolean
  featured: boolean
  meta_title: string
  meta_description: string
  tags: string
  images: string[]
}

export interface CheckoutFormData {
  customer_name: string
  customer_phone: string
  customer_email: string
  customer_address: string
  notes: string
}

// Pagination
export interface PaginationMeta {
  page: number
  per_page: number
  total: number
  total_pages: number
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: PaginationMeta
}

// Filters
export interface ProductFilters {
  category?: string
  min_price?: number
  max_price?: number
  search?: string
  featured?: boolean
  page?: number
  per_page?: number
  sort?: 'newest' | 'price_asc' | 'price_desc' | 'name'
}
