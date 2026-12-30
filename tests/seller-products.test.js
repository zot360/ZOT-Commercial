import { readFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';

function testProductModelExists() {
  assert(existsSync('backend/models/product.js'), 'backend/models/product.js manquant');
  const src = readFileSync('backend/models/product.js', 'utf8');
  assert(src.includes('seller') || src.includes('Seller'), 'le produit doit appartenir à un vendeur');
  assert(src.includes('published') || src.includes('isPublished'), 'le produit doit avoir un statut de publication');
}

function testSellerProductsApiExists() {
  assert(existsSync('backend/api/seller-products.js'), 'backend/api/seller-products.js manquant');
  const src = readFileSync('backend/api/seller-products.js', 'utf8');
  assert(src.includes('/admin/sellers/me/products'), 'doit définir la route des produits vendeur');
  assert(src.includes('subscriptionStatus') || src.includes('active') || src.includes('pending'), 'doit vérifier le statut d\'abonnement du vendeur');
}

function testSellerStorefrontComponentExists() {
  assert(existsSync('web/components/SellerStorefront.tsx'), 'web/components/SellerStorefront.tsx manquant');
}

function testSellerPublicPageExists() {
  assert(existsSync('web/app/seller/[sellerId]/page.tsx'), 'web/app/seller/[sellerId]/page.tsx manquant');
}

function testRejectsUnpaidSeller() {
  const src = readFileSync('backend/api/seller-products.js', 'utf8');
  assert(
    src.includes('rejected') ||
    src.includes('reject') ||
    src.includes('403') ||
    src.includes('forbidden') ||
    src.includes('inactive'),
    'l\'API doit rejeter la mise en vente pour un vendeur non payé'
  );
}

function testProductsMutationScopedToSeller() {
  const src = readFileSync('backend/api/seller-products.js', 'utf8');
  assert(
    src.includes('sellerId') &&
    (src.includes('updateProduct(req.params.id, sellerId') ||
      src.includes('deleteProduct(req.params.id, sellerId')),
    'la modification/suppression de produit doit etre scopee au vendeur authentifie (sellerId)'
  );
}

testProductModelExists();
testSellerProductsApiExists();
testSellerStorefrontComponentExists();
testSellerPublicPageExists();
testRejectsUnpaidSeller();
testProductsMutationScopedToSeller();
console.log('Tous les tests de vitrines vendeurs passent.');
