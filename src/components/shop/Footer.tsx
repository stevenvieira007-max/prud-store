import Link from 'next/link'
import type { SiteSettings } from '@/types'

const SocialIcon = ({ href, label, children }: { href: string; label: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10
      hover:bg-white/20 transition-colors text-white text-sm"
  >
    {children}
  </a>
)

export default function Footer({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              {(settings.shop_logo as string) ? (
                <img src={settings.shop_logo as string} alt={settings.shop_name as string} className="h-8 w-auto" />
              ) : (
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-orange-400 flex items-center justify-center">
                  <span className="text-white font-black text-sm">P</span>
                </div>
              )}
              <span className="font-black text-lg">{settings.shop_name as string}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              {settings.shop_slogan as string}
            </p>
            {/* Social */}
            <div className="flex items-center gap-2">
              {(settings.social_facebook as string) && (
                <SocialIcon href={settings.social_facebook as string} label="Facebook">f</SocialIcon>
              )}
              {(settings.social_instagram as string) && (
                <SocialIcon href={settings.social_instagram as string} label="Instagram">📷</SocialIcon>
              )}
              {(settings.social_tiktok as string) && (
                <SocialIcon href={settings.social_tiktok as string} label="TikTok">🎵</SocialIcon>
              )}
              {(settings.social_youtube as string) && (
                <SocialIcon href={settings.social_youtube as string} label="YouTube">▶</SocialIcon>
              )}
              {(settings.contact_whatsapp as string) && (
                <SocialIcon
                  href={`https://wa.me/${(settings.contact_whatsapp as string).replace(/\D/g, '')}`}
                  label="WhatsApp"
                >
                  💬
                </SocialIcon>
              )}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-300">
              Boutique
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: '/boutique', label: 'Tous les produits' },
                { href: '/boutique?cat=cosmetique-beaute', label: 'Cosmétique & Beauté' },
                { href: '/boutique?cat=sante-bien-etre', label: 'Santé & Bien-être' },
                { href: '/boutique?cat=jouets-enfants', label: 'Jouets & Enfants' },
                { href: '/boutique?cat=accessoires-tech', label: 'Accessoires Tech' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-300">
              Informations
            </h3>
            <ul className="space-y-2.5 mb-6">
              <li>
                <Link href="/cgv" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Conditions générales de vente
                </Link>
              </li>
              <li>
                <Link href="/politique-confidentialite" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>

            <div className="space-y-2 text-sm text-gray-400">
              {(settings.contact_address as string) && (
                <p>📍 {settings.contact_address as string}</p>
              )}
              {(settings.contact_email as string) && (
                <p>✉️ <a href={`mailto:${settings.contact_email}`} className="hover:text-white transition-colors">{settings.contact_email as string}</a></p>
              )}
              {(settings.contact_whatsapp as string) && (
                <p>💬 <a
                  href={`https://wa.me/${(settings.contact_whatsapp as string).replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {settings.contact_whatsapp as string}
                </a></p>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-gray-500">
            © {year} {settings.shop_name as string}. Tous droits réservés.
          </p>
          {(settings.tiktok_shop_enabled as boolean) && (settings.tiktok_shop_url as string) && (
            <a
              href={settings.tiktok_shop_url as string}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
            >
              🎵 Retrouvez-nous sur TikTok Shop
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
