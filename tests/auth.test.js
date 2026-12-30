import { readFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';

function testBackendAuthRoutesExist() {
  assert(existsSync('backend/api/auth.js'), 'backend/api/auth.js manquant');
  const src = readFileSync('backend/api/auth.js', 'utf8');
  assert(src.includes('/admin/sellers/register'), 'doit définir la route d\'inscription vendeur');
  assert(src.includes('seller'), 'doit gérer l\'entité vendeur');
}

function testWebAuthExports() {
  assert(existsSync('web/lib/auth.ts'), 'web/lib/auth.ts manquant');
  const src = readFileSync('web/lib/auth.ts', 'utf8');
  assert(src.includes('signIn'), 'doit exporter signIn');
  assert(src.includes('signOut'), 'doit exporter signOut');
  assert(src.includes('useSession'), 'doit exporter useSession');
}

function testMobileAuthExports() {
  assert(existsSync('mobile/lib/auth.ts'), 'mobile/lib/auth.ts manquant');
  const src = readFileSync('mobile/lib/auth.ts', 'utf8');
  assert(src.includes('login') || src.includes('signIn'), 'doit exposer la connexion');
  assert(src.includes('register') || src.includes('signUp'), 'doit exposer l\'inscription');
  assert(src.includes('logout') || src.includes('signOut'), 'doit exposer la déconnexion');
}

function testSellerRegistrationSetsPendingPayment() {
  const src = readFileSync('backend/api/auth.js', 'utf8');
  assert(src.includes('pending'), 'l\'inscription vendeur doit définir un statut en attente de paiement');
}

function testCustomerLoginReturnsSession() {
  const src = readFileSync('backend/api/auth.js', 'utf8');
  assert(src.includes('session') || src.includes('token') || src.includes('jwt'), 'le login acheteur doit gérer une session/token');
}

function testAuthLoginPathMatchesFrontends() {
  const src = readFileSync('backend/api/auth.js', 'utf8');
  assert(src.includes('/api/auth/login'), 'le login acheteur doit exposer /api/auth/login (cohérence web et mobile)');
}

function testSellerRegistrationRequiresAuthentication() {
  const src = readFileSync('backend/api/auth.js', 'utf8');
  assert(
    src.includes('requireAuth') || src.includes('401') || src.includes('unauthorized') || src.includes('non authentifie'),
    'l inscription vendeur doit verifier l authentification du demandeur avant de creer un profil'
  );
}

testBackendAuthRoutesExist();
testWebAuthExports();
testMobileAuthExports();
testSellerRegistrationSetsPendingPayment();
testCustomerLoginReturnsSession();
testAuthLoginPathMatchesFrontends();
testSellerRegistrationRequiresAuthentication();
console.log('Tous les tests d\'authentification passent.');
