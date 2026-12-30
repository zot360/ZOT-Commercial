# ZOT-Commercial Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construire ZOT-Commercial, une place de marché multi-vendeurs sophistiquée et attrayante, plus avancée qu'Alibaba.com, avec inscription payante vendeurs, vente de produits, extensions installables, site web, application Android (Play Store) et dépôt GitHub monorepo.

**Architecture:** Backend e-commerce headless (MedusaJS) pour catalogues, commandes, paiements et multi-vendeur natif. Frontends custom : Next.js pour le web, Expo/React Native pour l'app Android. Extensions installables comme plugins backend et modules frontend. Base de données PostgreSQL. Paiements : Stripe Connect, PayPal, FedaPay, Kiapay.

**Tech Stack:** Next.js, Tailwind CSS, shadcn/ui ; Expo (React Native) ; MedusaJS ; PostgreSQL ; Stripe Connect, PayPal, FedaPay, Kiapay ; NextAuth/identité MedusaJS ; Vercel (web) ; EAS (mobile) ; GitHub monorepo (web/, mobile/, backend/, extensions/).

**Spec:** C:\Users\LENOVO ThinkPad L15\design-zot-commercial.md

## Global Constraints

- Place de marché multi-vendeurs uniquement (pas d'inventaire propre à la plateforme).
- Inscription et abonnements payants côté vendeur.
- Moyens de paiement : Stripe, PayPal, FedaPay, Kiapay.
- Extensions installables à chaud, sans recompilation de l'application.
- Dépôt GitHub monorepo : web/, mobile/, backend/, extensions/.
- Publication sur le Google Play Store (application Android).
- Design premium, plus sophistiqué qu'Alibaba.com.

## Review Focus

- Paiement d'abonnement vendeur échoué → accès vendeur suspendu, pas de mise en vente autorisée.
- Produit publié par un vendeur non payé → rejeté par l'API, invisible aux acheteurs.
- Webhook de paiement (Stripe, PayPal, FedaPay, Kiapay) reçu deux fois → idempotence, aucun double crédit.
- Installation d'extension par un vendeur sans abonnement actif → refusée.
- Connexion acheteur et vendeur avec les mêmes crédentials → deux profils distincts, séparés.

---

### Task 1: Scaffold monorepo et configuration de base

**Files:**
- Create: `package.json` (root, workspace config)
- Create: `web/package.json` (Next.js)
- Create: `mobile/package.json` (Expo)
- Create: `backend/package.json` (MedusaJS)
- Create: `extensions/package.json` (système d'extensions)
- Create: `.gitignore`, `README.md`

**Interfaces:**
- Consumes: none
- Produces: workspace prêt, `npm install` fonctionne à la racine

- [ ] **Step 1: Créer le monorepo avec workspaces**

Créer `package.json` à la racine configurant les workspaces `web`, `mobile`, `backend`, `extensions`.

- [ ] **Step 2: Initialiser chaque sous-projet**

`web` : Next.js + Tailwind + shadcn/ui. `mobile` : Expo. `backend` : MedusaJS. `extensions` : squelette vide.

- [ ] **Step 3: Vérifier `npm install` à la racine**

Run: `npm install` (ou `yarn install` selon le gestionnaire choisi)

Expected: aucune erreur, node_modules présents dans chaque workspace.

- [ ] **Step 4: Commit**

```bash
git add package.json web mobile backend extensions .gitignore README.md
git commit -m "chore: scaffold monorepo ZOT-Commercial"
```

---

### Task 2: Backend MedusaJS et base de données PostgreSQL

**Files:**
- Create: `backend/medusa-config.js`
- Create: `backend/data-source.js` (connexion PostgreSQL)
- Create: `backend/subscribers/seller-subscription.js`

**Interfaces:**
- Consumes: configuration base de données (à préciser par l'utilisateur)
- Produces: backend MedusaJS démarré, base PostgreSQL connectée, modules vendeurs et abonnements enregistrés

- [ ] **Step 1: Configurer MedusaJS avec PostgreSQL**

Écrire `medusa-config.js` et `data-source.js` pointant vers PostgreSQL.

- [ ] **Step 2: Créer le module vendeur et abonnement**

Entités : `Seller`, `SellerSubscription`, `SubscriptionPlan`. Un vendeur a un plan et un statut d'abonnement (actif/expiré).

- [ ] **Step 3: Ajouter l'abonné de renouvellement d'abonnement**

`SellerSubscription` écoute les événements de paiement pour activer/désactiver le statut vendeur.

- [ ] **Step 4: Démarrer le backend et vérifier la connexion DB**

Run: `npx medusa develop` (ou commande équivalente)

Expected: serveur répond, migrations appliquées, tables `seller`, `seller_subscription`, `subscription_plan` créées.

- [ ] **Step 5: Commit**

```bash
git add backend/medusa-config.js backend/data-source.js backend/subscribers/seller-subscription.js
git commit -m "feat: backend MedusaJS, multi-vendeur et abonnements"
```

---

### Task 3: Authentification acheteurs et vendeurs

**Files:**
- Create: `backend/api/auth.js` (ou utiliser l'auth MedusaJS native)
- Create: `web/lib/auth.ts` (NextAuth ou intégration Medusa)
- Create: `mobile/lib/auth.ts`

**Interfaces:**
- Consumes: entités `Seller` et `Customer` du backend (Task 2)
- Produces: login/inscription acheteur et vendeur, sessions séparées

- [ ] **Step 1: Activer l'auth MedusaJS (acheteurs)**

Configurer les providers et les routes d'authentification côté backend.

- [ ] **Step 2: Ajouter l'inscription vendeur avec plan d'abonnement**

Route POST `/admin/sellers/register` : crée le vendeur, attache un plan, génère une facture d'abonnement.

- [ ] **Step 3: Intégrer l'auth côté web (NextAuth/Medusa)**

`web/lib/auth.ts` expose `signIn`, `signOut`, `useSession` pour acheteurs et vendeurs.

- [ ] **Step 4: Intégrer l'auth côté mobile (Expo)**

`mobile/lib/auth.ts` stocke le token de session, expose login/inscription/déconnexion.

- [ ] **Step 5: Tester les flux d'auth**

Test unitaire : inscription vendeur crée un profil avec statut `pending_payment`; login acheteur renvoie une session.

- [ ] **Step 6: Commit**

```bash
git add backend/api/auth.js web/lib/auth.ts mobile/lib/auth.ts tests/auth.test.js
git commit -m "feat: authentification acheteurs et vendeurs"
```

---

### Task 4: Paiements : Stripe Connect, PayPal, FedaPay, Kiapay

**Files:**
- Create: `backend/services/payment-stripe.js`
- Create: `backend/services/payment-paypal.js`
- Create: `backend/services/payment-fedapay.js`
- Create: `backend/services/payment-kiapay.js`
- Create: `backend/subscribers/payment-webhooks.js`

**Interfaces:**
- Consumes: `SellerSubscription` (Task 2), `Order` (MedusaJS natif)
- Produces: création de session de paiement, traitement des webhooks, mise à jour du statut d'abonnement

- [ ] **Step 1: Service Stripe Connect**

Création de compte connecté vendeur, session de paiement d'abonnement, webhook `checkout.session.completed`.

- [ ] **Step 2: Service PayPal**

Création de commande PayPal, capture, webhook de notification.

- [ ] **Step 3: Service FedaPay**

Création de transaction, callback de paiement.

- [ ] **Step 4: Service Kiapay**

Création de paiement mobile money, notification de statut.

- [ ] **Step 5: Abonné webhooks idempotent**

Chaque webhook vérifie l'identifiant de transaction avant de créditer (pas de double crédit).

- [ ] **Step 6: Tester chaque processeur**

Test unitaire par processeur : webhook valide active l'abonnement ; webhook dupliqué est ignoré.

- [ ] **Step 7: Commit**

```bash
git add backend/services/payment-*.js backend/subscribers/payment-webhooks.js tests/payment.test.js
git commit -m "feat: paiements Stripe, PayPal, FedaPay, Kiapay avec webhooks idempotents"
```

---

### Task 5: Vitrines vendeurs et mise en vente de produits

**Files:**
- Create: `backend/models/product.js` (extension Medusa Product si besoin)
- Create: `backend/api/seller-products.js`
- Create: `web/components/SellerStorefront.tsx`
- Create: `web/app/seller/[sellerId]/page.tsx`

**Interfaces:**
- Consumes: `Seller` (Task 2), authentification vendeur (Task 3)
- Produces: un vendeur peut créer, éditer, publier des produits ; vitrine publique accessible par URL

- [ ] **Step 1: Modèle produit lié au vendeur**

Chaque produit appartient à un `Seller`. Seuls les vendeurs abonnés peuvent publier.

- [ ] **Step 2: API produits côté vendeur**

POST/PATCH/DELETE `/admin/sellers/me/products`. Rejet si abonnement inactif.

- [ ] **Step 3: Vitrine publique vendeur**

Page `/seller/[sellerId]` listant les produits publiés du vendeur, avec design premium.

- [ ] **Step 4: Tester la règle d'abonnement**

Test : produit créé par un vendeur non payé n'est pas publié / est rejeté par l'API.

- [ ] **Step 5: Commit**

```bash
git add backend/models/product.js backend/api/seller-products.js web/components/SellerStorefront.tsx web/app/seller/[sellerId]/page.tsx tests/seller-products.test.js
git commit -m "feat: vitrines vendeurs et mise en vente de produits"
```

---

### Task 6: Front web Next.js (design premium, plus sophistiqué qu'Alibaba)

**Files:**
- Create: `web/app/layout.tsx`
- Create: `web/app/page.tsx` (page d'accueil marketplace)
- Create: `web/components/ProductCard.tsx`
- Create: `web/components/SearchBar.tsx`
- Create: `web/components/Navbar.tsx`
- Create: `web/components/Footer.tsx`
- Create: `web/styles/globals.css` (Tailwind, mode sombre, animations)

**Interfaces:**
- Consumes: API produits (Task 5), auth web (Task 3)
- Produces: site web public avec recherche, fiches produits, navigation vendeur, mode sombre

- [ ] **Step 1: Mise en place Tailwind + shadcn/ui + thème sombre**

`globals.css` avec variables de couleur premium, mode sombre activable.

- [ ] **Step 2: Navbar et pied de page**

Navigation acheteur, lien vers vitrines vendeurs, connexion.

- [ ] **Step 3: Page d'accueil marketplace**

Banner, catégories, produits en vedette, barre de recherche.

- [ ] **Step 4: Fiche produit et panneau vendeur**

`ProductCard` avec image, prix, vendeur, bouton d'achat/panier.

- [ ] **Step 5: Tester le rendu et l'accessibilité**

Test visuel ou de composant : page d'accueil affiche au moins 3 produits, mode sombre bascule correctement.

- [ ] **Step 6: Commit**

```bash
git add web/app/layout.tsx web/app/page.tsx web/components/*.tsx web/styles/globals.css
git commit -m "feat: front web marketplace design premium"
```

---

### Task 7: Application mobile Expo/React Native (Play Store)

**Files:**
- Create: `mobile/app.json` (configuration Expo, nom ZOT-Commercial)
- Create: `mobile/App.tsx`
- Create: `mobile/screens/HomeScreen.tsx`
- Create: `mobile/screens/SellerStorefrontScreen.tsx`
- Create: `mobile/screens/LoginScreen.tsx`
- Create: `mobile/components/ProductItem.tsx`
- Create: `mobile/eas.json` (builds pour Play Store)

**Interfaces:**
- Consumes: API backend (Task 2, 4, 5), auth mobile (Task 3)
- Produces: app Android fonctionnelle : navigation, connexion, liste produits, vitrine vendeur

- [ ] **Step 1: Configurer Expo et nom de l'application**

`app.json` : `name: "ZOT-Commercial"`, `slug: "zot-commercial"`, package Android.

- [ ] **Step 2: Navigation et écrans principaux**

Navigation par onglets : accueil, recherche, panier, profil.

- [ ] **Step 3: Écran accueil et liste produits**

`HomeScreen` récupère les produits via l'API backend, affiche `ProductItem`.

- [ ] **Step 4: Écran vitrine vendeur**

`SellerStorefrontScreen` affiche les produits d'un vendeur sélectionné.

- [ ] **Step 5: Configurer EAS pour le build Android**

`eas.json` avec profil de build pour le Play Store (release, keystore à fournir par l'utilisateur).

- [ ] **Step 6: Tester l'app sur émulateur Android**

Run: `npx expo start` ou build d'émulateur. Vérifier navigation et chargement produits.

- [ ] **Step 7: Commit**

```bash
git add mobile/app.json mobile/App.tsx mobile/screens/*.tsx mobile/components/*.tsx mobile/eas.json
git commit -m "feat: application mobile Expo pour le Play Store"
```

---

### Task 8: Système d'extensions installables

**Files:**
- Create: `extensions/registry.js` (catalogue d'extensions)
- Create: `extensions/installer.js` (installation à chaud)
- Create: `backend/api/extensions.js` (gestion extensions côté vendeur)
- Create: `web/components/ExtensionManager.tsx` (ou mobile équivalent)

**Interfaces:**
- Consumes: `Seller` avec abonnement actif (Task 2, 3)
- Produces: un vendeur abonné peut installer/configurer une extension depuis son admin

- [ ] **Step 1: Registre d'extensions**

`extensions/registry.js` liste les extensions disponibles (nom, version, description, prix gratuit/payant).

- [ ] **Step 2: API d'installation d'extension**

POST `/admin/sellers/me/extensions/install` : vérifie l'abonnement actif, installe l'extension pour le vendeur.

- [ ] **Step 3: Gestionnaire d'extensions côté front**

Composant web (et/ou mobile) pour parcourir et installer des extensions.

- [ ] **Step 4: Tester l'installation conditionnée à l'abonnement**

Test : extension refusée si abonnement inactif ; installée si actif.

- [ ] **Step 5: Commit**

```bash
git add extensions/registry.js extensions/installer.js backend/api/extensions.js web/components/ExtensionManager.tsx tests/extensions.test.js
git commit -m "feat: extensions installables pour vendeurs abonnés"
```

---

### Task 9: Dépôt GitHub, CI et publication Play Store

**Files:**
- Create: `.github/workflows/ci.yml`
- Create: `.github/workflows/release.yml`
- Create: `mobile/play-store-listing.md` (informations de publication, à fournir par l'utilisateur)

**Interfaces:**
- Consumes: code des tâches 1 à 8
- Produces: dépôt GitHub avec CI, builds automatiques, instructions de publication Play Store

- [ ] **Step 1: Créer le dépôt GitHub et pousser le code**

Initialiser git, créer le dépôt distant, pousser les branches `main` et éventuellement `develop`.

- [ ] **Step 2: Workflow CI**

`.github/workflows/ci.yml` : lint, tests, build web et mobile à chaque push.

- [ ] **Step 3: Workflow release Play Store**

`.github/workflows/release.yml` : build Android signé (EAS), artefact prêt pour le Play Store. Signature et compte développeur fournis par l'utilisateur.

- [ ] **Step 4: Documenter la publication Play Store**

`mobile/play-store-listing.md` : étapes, captures, description, politiques Google Play.

- [ ] **Step 5: Vérifier la CI passe sur une push test**

Run: pousser une branche de test, vérifier que la CI vertifie.

- [ ] **Step 6: Commit**

```bash
git add .github/workflows/ci.yml .github/workflows/release.yml mobile/play-store-listing.md
git commit -m "feat: CI, dépôt GitHub et préparation publication Play Store"
```

---

## Plan terminé et sauvegardé

Le plan est enregistré dans `docs/superpowers/plans/2026-12-30-zot-commercial.md`.

Veuillez réviser ce plan. Capture-t-il ce que vous voulez ?

Deux approches d'exécution sont possibles :

- **Subagent-driven** — un sous-agent frais implémente chaque tâche, un réviseur frais vérifie avant la suivante, puis une révision complète de branche à la fin. Plus approfondi ; coûte un contexte frais par tâche et par réviseur.
- **Native** — j'implémente chaque tâche moi-même dans cette session, puis un seul réviseur sur le modèle le plus capable vérifie toute la branche. Le plus rapide et le moins coûteux ; pas de révision indépendante avant la fin.

Pour ce plan, je recommande l'approche **Native** : les tâches sont nombreuses et fortement dépendantes les unes des autres (interfaces partagées), et une erreur de livraison coûterait cher en refactorisation croisée. Le plan porte déjà les décisions d'interface, ce qui limite le besoin de révision par tâche.

Le plan vous convient-il, et quelle approche d'exécution préférez-vous ?