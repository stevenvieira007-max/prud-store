-- ============================================
-- PRUD_STORE - Seed Data
-- ============================================

-- ============================================
-- CATÉGORIES
-- ============================================
INSERT INTO categories (id, name, slug, description, icon, sort_order) VALUES
  ('cat-cosm-0001-0000-000000000001', 'Cosmétique & Beauté', 'cosmetique-beaute', 'Produits de soin, masques, savons et soins visage & corps', '✨', 1),
  ('cat-sant-0001-0000-000000000002', 'Santé & Bien-être', 'sante-bien-etre', 'Produits naturels pour votre santé et votre bien-être', '🌿', 2),
  ('cat-jout-0001-0000-000000000003', 'Jouets & Enfants', 'jouets-enfants', 'Jouets éducatifs et ludiques pour enfants', '🧸', 3),
  ('cat-tech-0001-0000-000000000004', 'Accessoires Tech', 'accessoires-tech', 'Accessoires et gadgets pour votre téléphone et bureau', '📱', 4);

-- ============================================
-- PRODUITS (7 produits de démarrage)
-- ============================================
INSERT INTO products (name, slug, description, short_description, price, compare_price, category_id, stock, active, featured, meta_title, meta_description, tags) VALUES

-- 1. Cactus Dansant
(
  'Cactus Dansant Musical',
  'cactus-dansant-musical',
  'Jouet en peluche cactus qui danse, chante et répète ce que vous dites ! Disponible en versions chinois, anglais, espagnol, arabe, vietnamien et russe. Idéal pour amuser les bébés et enfants. Le cactus bouge au rythme de la musique et imite votre voix avec une qualité sonore excellente. Fonctionne avec piles AA.',
  'Peluche cactus musicale qui danse et répète votre voix — cadeau parfait pour bébé',
  NULL,
  NULL,
  'cat-jout-0001-0000-000000000003',
  50,
  true,
  true,
  'Cactus Dansant Musical | Jouet Bébé Enfant | Prud_Store',
  'Jouet cactus dansant qui répète votre voix. Cadeau original et amusant pour bébé et enfant. Livraison rapide.',
  ARRAY['cactus', 'jouet', 'bébé', 'musical', 'peluche', 'tendance']
),

-- 2. Kormesic Black Mask
(
  'Kormesic Black Mask – Masque Peel-Off Charbon',
  'kormesic-black-mask',
  'Masque facial peel-off au charbon de bambou activé pour un nettoyage profond des pores. Élimine les points noirs, les impuretés et traite l''acné. Formule professionnelle 100g / 3.53oz. Résultats visibles dès la première utilisation. Convient pour tous types de peaux.',
  'Masque peel-off charbon bambou — nettoie les pores, élimine les points noirs',
  NULL,
  NULL,
  'cat-cosm-0001-0000-000000000001',
  100,
  true,
  true,
  'Kormesic Black Mask Charbon | Anti Points Noirs | Prud_Store',
  'Masque peel-off au charbon de bambou activé. Nettoyage profond des pores, anti points noirs. 100g.',
  ARRAY['masque', 'charbon', 'peel-off', 'points noirs', 'cosmétique', 'soin visage']
),

-- 3. SP14 Probiotic Toothpaste
(
  'Coorst SP14 – Dentifrice Probiotique Blanchissant',
  'coorst-sp14-dentifrice-probiotique',
  'Dentifrice probiotique nouvelle génération avec 4 types de probiotiques pour des dents éclatantes. Blanchit les dents en profondeur, réduit les taches, donne une haleine fraîche durable et renforce l''émail. Formule douce sans peroxyde. Résultats visibles en 2 semaines.',
  'Dentifrice probiotique blanchissant — dents blanches, haleine fraîche, dents solides',
  NULL,
  NULL,
  'cat-sant-0001-0000-000000000002',
  80,
  true,
  false,
  'SP14 Dentifrice Probiotique Blanchissant | Coorst | Prud_Store',
  'Dentifrice probiotique SP14 avec 4 probiotiques. Blanchit les dents, haleine fraîche, renforce l''émail.',
  ARRAY['dentifrice', 'probiotique', 'blanchissant', 'haleine', 'soin dentaire']
),

-- 4. Bee Venom Ointment
(
  'KanyeHB Bee Venom – Pommade Soulagement Douleurs',
  'kanyehb-bee-venom-pommade',
  'Pommade thérapeutique au venin d''abeille pour soulager rapidement les douleurs articulaires et musculaires. Efficace contre les entorses du genou, les dommages osseux, les déchirures du ménisque et les douleurs chroniques. Formule à pénétration rapide, sûre et efficace. 20g / 0.71oz.',
  'Pommade venin d''abeille contre douleurs articulaires — genou, ménisque, os',
  NULL,
  NULL,
  'cat-sant-0001-0000-000000000002',
  60,
  true,
  false,
  'Bee Venom Pommade Douleurs Articulaires | KanyeHB | Prud_Store',
  'Pommade au venin d''abeille pour soulager les douleurs du genou, ménisque et os. Pénétration rapide. 20g.',
  ARRAY['bee venom', 'pommade', 'douleur', 'genou', 'ménisque', 'articulation', 'santé']
),

-- 5. Mullein Leaf Extract
(
  'Mullein Super Concentré – Extrait Feuille de Bouillon Blanc',
  'mullein-extrait-feuille-bouillon-blanc',
  'Extrait super concentré de feuille de bouillon blanc (Mullein) pour le nettoyage et le soutien pulmonaire. Formule naturelle 60ml / 2fl.oz. Aide à dégager les voies respiratoires, soutient la santé des poumons. Idéal pour les fumeurs ou personnes souffrant de problèmes respiratoires.',
  'Extrait concentré bouillon blanc — nettoyage pulmonaire et soutien respiratoire naturel',
  NULL,
  NULL,
  'cat-sant-0001-0000-000000000002',
  40,
  true,
  false,
  'Mullein Extrait Bouillon Blanc | Soutien Pulmonaire | Prud_Store',
  'Extrait super concentré de mullein (bouillon blanc) pour nettoyer et soutenir les poumons. 60ml naturel.',
  ARRAY['mullein', 'bouillon blanc', 'poumons', 'respiratoire', 'extrait', 'naturel']
),

-- 6. Savon Turmeric & Kojic Acid
(
  'Savon Turmeric & Kojic Acid – Visage & Corps',
  'savon-turmeric-kojic-acid',
  'Savon naturel au curcuma et à l''acide kojique pour unifier et illuminer le teint. Réduit les taches sombres et l''hyperpigmentation. Convient pour le visage et le corps. Formule douce enrichie en antioxydants. Utilisable quotidiennement. Résultats visibles dès 3 semaines.',
  'Savon curcuma + acide kojique — peau lumineuse, taches réduites, teint unifié',
  NULL,
  NULL,
  'cat-cosm-0001-0000-000000000001',
  70,
  true,
  true,
  'Savon Turmeric Kojic Acid | Éclaircissant Visage Corps | Prud_Store',
  'Savon au curcuma et acide kojique pour unifier le teint et réduire les taches. Visage et corps. Résultats en 3 semaines.',
  ARRAY['savon', 'curcuma', 'kojic', 'éclaircissant', 'taches', 'teint', 'cosmétique']
),

-- 7. Amplificateur d'Écran F3
(
  'Amplificateur d''Écran F3 – Loupe Téléphone HD',
  'amplificateur-ecran-f3-loupe-telephone',
  'Amplificateur d''écran portable F3 haute définition pour regarder des vidéos, films et jouer confortablement sans fatiguer les yeux. Design extractible et pliable. Compatible avec tous les smartphones. Disponible en 10 et 12 pouces. Protège les yeux grâce à l''agrandissement optique sans distorsion.',
  'Loupe écran smartphone HD 10/12 pouces — protège les yeux, confort de visionnage',
  NULL,
  NULL,
  'cat-tech-0001-0000-000000000004',
  30,
  true,
  true,
  'Amplificateur Écran F3 HD Téléphone | 10 12 Pouces | Prud_Store',
  'Amplificateur écran téléphone F3 HD. Loupe 10 ou 12 pouces extractible pour regarder films et vidéos. Protection yeux.',
  ARRAY['amplificateur', 'écran', 'loupe', 'téléphone', 'HD', 'tech', 'accessoire']
);

-- ============================================
-- PARAMÈTRES DU SITE
-- ============================================
INSERT INTO site_settings (key, value, type, label, group_name) VALUES

-- Informations boutique
('shop_name', 'Prud_Store', 'text', 'Nom de la boutique', 'general'),
('shop_slogan', 'Les tendances du moment, livrées chez vous', 'text', 'Slogan', 'general'),
('shop_description', 'Prud_Store, votre boutique en ligne de produits tendances : cosmétique, santé, jouets et accessoires tech. Commandez facilement via WhatsApp.', 'text', 'Description boutique', 'general'),
('shop_logo', '', 'image', 'Logo', 'general'),
('shop_favicon', '', 'image', 'Favicon', 'general'),

-- Contact
('contact_whatsapp', '+229XXXXXXXX', 'text', 'Numéro WhatsApp', 'contact'),
('contact_email', 'contact@prudstore.com', 'text', 'Email', 'contact'),
('contact_address', 'Cotonou, Bénin', 'text', 'Adresse', 'contact'),
('contact_city', 'Cotonou', 'text', 'Ville', 'contact'),

-- Réseaux sociaux
('social_facebook', '', 'text', 'Facebook URL', 'social'),
('social_instagram', '', 'text', 'Instagram URL', 'social'),
('social_tiktok', '', 'text', 'TikTok URL', 'social'),
('social_youtube', '', 'text', 'YouTube URL', 'social'),
('social_whatsapp_channel', '', 'text', 'Canal WhatsApp URL', 'social'),

-- TikTok Shop
('tiktok_shop_enabled', 'false', 'boolean', 'TikTok Shop activé', 'tiktok'),
('tiktok_pixel_id', '', 'text', 'TikTok Pixel ID', 'tiktok'),
('tiktok_shop_url', '', 'text', 'URL Boutique TikTok', 'tiktok'),

-- SEO
('seo_title', 'Prud_Store | Boutique en ligne tendances', 'text', 'Titre SEO global', 'seo'),
('seo_description', 'Découvrez les produits tendances sur Prud_Store : cosmétique, santé, jouets, tech. Commandez facilement, livraison rapide.', 'text', 'Description SEO globale', 'seo'),
('seo_og_image', '', 'image', 'Image Open Graph', 'seo'),
('seo_google_analytics', '', 'text', 'Google Analytics ID', 'seo'),

-- WhatsApp commandes
('whatsapp_order_template', 'Bonjour Prud_Store ! 👋\nJe souhaite commander :\n\n{items}\n\nTotal : {total}\n\nMes infos :\nNom : {name}\nAdresse : {address}', 'text', 'Template message commande', 'orders'),
('whatsapp_order_prefix', '+229', 'text', 'Préfixe WhatsApp', 'orders'),

-- Livraison
('delivery_enabled', 'true', 'boolean', 'Livraison activée', 'delivery'),
('delivery_free_from', '0', 'text', 'Livraison gratuite à partir de (0 = toujours payante)', 'delivery'),
('delivery_price', '0', 'text', 'Prix livraison par défaut', 'delivery'),
('delivery_zones', '[]', 'json', 'Zones de livraison', 'delivery'),

-- KKiaPay (désactivé pour l''instant)
('kkiapay_enabled', 'false', 'boolean', 'KKiaPay activé', 'payment'),
('kkiapay_public_key', '', 'text', 'KKiaPay Clé Publique', 'payment'),
('kkiapay_sandbox', 'true', 'boolean', 'KKiaPay mode sandbox', 'payment'),

-- Bannière annonce
('announcement_enabled', 'false', 'boolean', 'Bannière annonce activée', 'announcement'),
('announcement_text', '🚀 Bienvenue sur Prud_Store ! Commandez via WhatsApp', 'text', 'Texte bannière', 'announcement'),
('announcement_color', '#FF9800', 'text', 'Couleur bannière', 'announcement'),

-- Homepage
('homepage_hero_title', 'Les tendances du moment', 'text', 'Titre Hero', 'homepage'),
('homepage_hero_subtitle', 'Cosmétique, santé, jouets et tech — livrés chez vous rapidement', 'text', 'Sous-titre Hero', 'homepage'),
('homepage_hero_cta_text', 'Découvrir la boutique', 'text', 'Texte bouton Hero', 'homepage'),
('homepage_hero_image', '', 'image', 'Image Hero', 'homepage'),
('homepage_featured_products', '[]', 'json', 'IDs produits à la une', 'homepage');

-- ============================================
-- PAGES DE CONTENU
-- ============================================
INSERT INTO pages_content (slug, title, content, meta_title, meta_description) VALUES

('cgv', 'Conditions Générales de Vente', 
'<h2>1. Objet</h2><p>Les présentes conditions générales de vente régissent les relations entre Prud_Store et ses clients.</p>
<h2>2. Commandes</h2><p>Les commandes sont passées via WhatsApp. Une confirmation sera envoyée par message.</p>
<h2>3. Prix</h2><p>Les prix sont indiqués en FCFA, toutes taxes comprises.</p>
<h2>4. Livraison</h2><p>La livraison est effectuée selon les zones et délais communiqués lors de la commande.</p>
<h2>5. Retours</h2><p>Tout retour doit être signalé dans les 48h suivant la réception.</p>
<h2>6. Contact</h2><p>Pour toute réclamation, contactez-nous via WhatsApp.</p>',
'CGV | Conditions Générales de Vente | Prud_Store',
'Conditions générales de vente de Prud_Store. Informations sur les commandes, livraisons et retours.'),

('politique-confidentialite', 'Politique de Confidentialité',
'<h2>1. Collecte des données</h2><p>Prud_Store collecte uniquement les données nécessaires au traitement de vos commandes : nom, téléphone, adresse.</p>
<h2>2. Utilisation</h2><p>Vos données sont utilisées exclusivement pour le traitement et la livraison de vos commandes.</p>
<h2>3. Conservation</h2><p>Vos données sont conservées pendant la durée légale applicable.</p>
<h2>4. Vos droits</h2><p>Vous disposez d''un droit d''accès, rectification et suppression de vos données.</p>
<h2>5. Contact</h2><p>Pour exercer vos droits, contactez-nous via WhatsApp ou email.</p>',
'Politique de Confidentialité | Prud_Store',
'Politique de confidentialité de Prud_Store. Gestion et protection de vos données personnelles.');
