# ZOT-Commercial — Document de conception

## Intent et pourquoi

ZOT-Commercial est une place de marché multi-vendeurs sophistiquée et attrayante, plus avancée qu'Alibaba.com. Des vendeurs indépendants paient pour s'inscrire et y vendre leurs produits. La plateforme est disponible sur site web, sur application Android (Play Store) et son code est versionné sur un dépôt GitHub. Un système d'extensions installables permet d'enrichir la plateforme sans recompilation.

## Goals

- Place de marché multi-vendeurs (plusieurs vendeurs indépendants, pas d'inventaire propre à la plateforme).
- Inscription et abonnements payants côté vendeur.
- Vitrines vendeurs personnalisables et design premium.
- Site web (Next.js) et application Android (Expo / React Native, Play Store).
- Extensions installables depuis l'administration vendeur.
- Moyens de paiement : Stripe, PayPal, FedaPay, Kiapay.
- Code ouvert et versionné sur GitHub (monorepo).

## Non-goals

- Vente directe par la plateforme (pas de stock propre).
- Application iOS (seul le Play Store est demandé pour le moment).
- Paiements en cryptomonnaie.

## Anti-goals

- Ne pas ressembler à Alibaba (design générique, expérience marketplace bas de gamme).
- Ne pas imposer une complexité inutile aux vendeurs.

## Contraintes

- Publication sur le Google Play Store (Google Play Billing possible pour les achats in-app, mais les paiements vendeurs passent par Stripe, PayPal, FedaPay, Kiapay).
- Dépôt GitHub monorepo.
- Extensions installables à chaud, sans recompilation de l'application.
- Soutenir le web et le mobile avec une seule API backend.

## Approche retenue (option 2)

Backend e-commerce headless (MedusaJS) pour les catalogues, les commandes, les paiements et le multi-vendeur natif. Frontends custom : Next.js pour le web, Expo/React Native pour l'application Android. Extensions comme plugins du backend et modules frontend. Ce choix couvre les paiements vendeurs et l'extensibilité tout en laissant le web et l'app entre les mains de l'équipe sur GitHub.

## Parties du how (choix effectués)

| Domaine | Choix | Raison |
|---------|-------|--------|
| Front web | Next.js, Tailwind CSS, shadcn/ui | Design premium, mode sombre, animations fluides |
| Mobile | Expo (React Native) | Publication Play Store, code partagé avec le web |
| Backend | MedusaJS (headless) | Multi-vendeur natif, plugins, headless |
| Base de données | PostgreSQL | Fiabilité, écosystème MedusaJS |
| Paiements | Stripe Connect, PayPal, FedaPay, Kiapay | Couverture internationale et régionale |
| Authentification | Intégrée MedusaJS / NextAuth | Connexion acheteurs et vendeurs |
| Hébergement web | Vercel | Déploiement Next.js simplifié |
| Hébergement mobile | EAS (Expo Application Services) | Builds et publication Play Store |
| Base de données hébergée | Fournisseur managé (à préciser) | Disponibilité et sauvegardes |
| Dépôt | GitHub monorepo (web/, mobile/, backend/, extensions/) | Code centralisé, versionné |

## Ce qui reste au builder

- Détails d'intégration technique de chaque processeur de paiement (Stripe, PayPal, FedaPay, Kiapay) avec les credentials et webhooks.
- Choix précis du fournisseur de base de données managée PostgreSQL.
- Spécification du catalogue d'extensions (installation, configuration, sandbox).
- Stratégie de publication sur le Play Store (compte développeur, signatures, descriptions).
- Plan de tests et de sécurité (authentification, protection des données de paiement).