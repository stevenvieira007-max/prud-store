import type { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'
import { getSettings } from '@/lib/settings'
import Navbar from '@/components/shop/Navbar'
import Footer from '@/components/shop/Footer'
import './globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings()
  return {
    title: { default: settings.seo_title as string, template: `%s | ${settings.shop_name}` },
    description: settings.seo_description as string,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
    openGraph: {
      type: 'website',
      siteName: settings.shop_name as string,
    },
    robots: { index: true, follow: true },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()

  return (
    <html lang="fr">
      <body className="font-sans antialiased">
        <Toaster position="top-center" />
        <Navbar settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  )
}
