# 🛍️ Prud_Store — Boutique E-commerce

Boutique e-commerce complète construite avec **Next.js 14**, **Supabase** et déployée sur **Vercel**.

---

## 🚀 Installation rapide

### 1. Cloner et installer
```bash
git clone <repo>
cd prud-store
npm install
```

### 2. Configurer les variables d'environnement
```bash
cp .env.local.example .env.local
# Remplir avec vos clés Supabase
```

### 3. Configurer Supabase
1. Créer un projet sur [supabase.com](https://supabase.com)
2. Aller dans **SQL Editor**
3. Exécuter `supabase/schema.sql` (tables + RLS + storage)
4. Exécuter `supabase/seed.sql` (catégories + 7 produits + paramètres)

### 4. Créer le compte admin
Dans Supabase → **Authentication** → **Users** → **Invite user**
Saisir votre email admin → vous recevrez un lien de confirmation.

### 5. Lancer en local
```bash
npm run dev
# → http://localhost:3000
```

---

## 📁 Structure du projet

```
src/
├── app/
│   ├── page.tsx               → Homepage
│   ├── boutique/              → Catalogue + pages produits
│   ├── categorie/[slug]/      → Pages catégories
│   ├── panier/                → Panier
│   ├── commander/             → Checkout WhatsApp
│   ├── contact/               → Page contact
│   ├── cgv/                   → CGV (depuis admin)
│   ├── politique-confidentialite/ → Politique (depuis admin)
│   └── admin/                 → Panneau administration
│       ├── login/             → Connexion admin
│       ├── products/          → CRUD produits + upload images
│       ├── categories/        → CRUD catégories
│       ├── orders/            → Gestion commandes
│       └── settings/          → Tous les paramètres du site
├── components/
│   ├── admin/                 → Composants admin (sidebar, forms...)
│   └── shop/                  → Composants boutique (navbar, footer...)
└── lib/
    ├── supabase/              → Clients browser + server
    ├── image-upload.ts        → Compression + upload images
    └── settings.ts            → Helper paramètres du site
```

---

## ⚙️ Fonctionnalités

### Boutique publique
- ✅ Homepage dynamique (hero, catégories, produits à la une)
- ✅ Catalogue avec filtres catégorie + tri + recherche
- ✅ Pages produits avec Schema.org (SEO)
- ✅ Panier localStorage
- ✅ Commande via WhatsApp (template personnalisable)
- ✅ Sitemap.xml auto-généré
- ✅ robots.txt
- ✅ CGV et politique de confidentialité éditables

### Panneau Admin
- ✅ Auth Supabase sécurisée (middleware Next.js)
- ✅ Dashboard avec stats
- ✅ CRUD produits complet
- ✅ Upload images depuis galerie mobile
- ✅ Compression automatique WebP (800KB max, 1200px)
- ✅ CRUD catégories
- ✅ Gestion commandes + mise à jour statut
- ✅ Paramètres globaux (100% sans code dur)

### SEO
- ✅ Métadonnées dynamiques par page
- ✅ Schema.org JSON-LD produits
- ✅ Open Graph images
- ✅ Sitemap dynamique
- ✅ URLs SEO-friendly avec slugs

---

## 🚀 Déploiement Vercel

1. Pousser le code sur GitHub
2. Importer sur [vercel.com](https://vercel.com)
3. Ajouter les variables d'environnement dans Vercel
4. Déployer !

---

## 💳 Activer KKiaPay (futur)

1. Créer un compte sur [kkiapay.me](https://kkiapay.me)
2. Dans Admin → Paramètres → KKiaPay :
   - Activer KKiaPay : `true`
   - Saisir votre clé publique
   - Désactiver le mode sandbox
3. Le bouton de paiement apparaît automatiquement

---

## 📞 Support

Commandes via WhatsApp uniquement pour l'instant.
Configuration dans Admin → Paramètres → WhatsApp Commandes.
