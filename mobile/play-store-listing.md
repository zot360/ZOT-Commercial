# ZOT-Commercial — Publication Google Play Store

## Informations de l'application

- **Nom** : ZOT-Commercial
- **Package** : com.zotcommercial.app
- **Catégorie** : Commerce
- **Version** : 1.0.0

## Description courte

Place de marché multi-vendeurs sophistiquée. Vendez et achetez en toute simplicité.

## Description complète

ZOT-Commercial est une place de marché multi-vendeurs où des vendeurs indépendants s'inscrivent (abonnement payant) pour vendre leurs produits. Disponible sur site web et application Android.

## Captures d'écran

À fournir : captures de la page d'accueil, fiche produit, vitrine vendeur, panier.

## Politiques Google Play

- Paiements in-app via Google Play Billing pour les achats dans l'application
- Paiements vendeurs externes : Stripe, PayPal, FedaPay, Kiapay
- Respect des règles de confidentialité et de protection des données

## Étapes de publication

1. Créer un compte développeur Google Play (25 $ frais unique)
2. Configurer la signature de l'application (keystore)
3. Builder l'APK via EAS (`eas build --platform android --profile production`)
4. Transférer l'APK sur la Google Play Console
5. Remplir la fiche magasin (description, captures, catégorie)
6. Soumettre pour révision

## Signatures et keystore

Le keystore de signature doit être fourni par l'utilisateur et ajouté aux secrets GitHub (EXPO_TOKEN, etc.).
