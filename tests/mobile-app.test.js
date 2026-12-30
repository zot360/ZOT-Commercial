import { readFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';

function testAppJsonConfig() {
  assert(existsSync('mobile/app.json'), 'mobile/app.json manquant');
  const pkg = JSON.parse(readFileSync('mobile/app.json', 'utf8'));
  assert(pkg.expo.name === 'ZOT-Commercial', 'l\'application doit se nommer ZOT-Commercial');
  assert(pkg.expo.slug === 'zot-commercial', 'le slug doit être zot-commercial');
  assert(pkg.expo && pkg.expo.android, 'la configuration Android doit être présente');
}

function testAppEntryExists() {
  assert(existsSync('mobile/App.tsx'), 'mobile/App.tsx manquant');
}

function testHomeScreenExists() {
  assert(existsSync('mobile/screens/HomeScreen.tsx'), 'mobile/screens/HomeScreen.tsx manquant');
}

function testSellerStorefrontScreenExists() {
  assert(existsSync('mobile/screens/SellerStorefrontScreen.tsx'), 'mobile/screens/SellerStorefrontScreen.tsx manquant');
}

function testLoginScreenExists() {
  assert(existsSync('mobile/screens/LoginScreen.tsx'), 'mobile/screens/LoginScreen.tsx manquant');
}

function testProductItemExists() {
  assert(existsSync('mobile/components/ProductItem.tsx'), 'mobile/components/ProductItem.tsx manquant');
  const src = readFileSync('mobile/components/ProductItem.tsx', 'utf8');
  assert(src.includes('price') || src.includes('Price'), 'ProductItem doit afficher un prix');
}

function testEasJsonExists() {
  assert(existsSync('mobile/eas.json'), 'mobile/eas.json manquant');
  const pkg = JSON.parse(readFileSync('mobile/eas.json', 'utf8'));
  assert(pkg.build || pkg.eas || pkg.builds, 'eas.json doit configurer les builds');
}

testAppJsonConfig();
testAppEntryExists();
testHomeScreenExists();
testSellerStorefrontScreenExists();
testLoginScreenExists();
testProductItemExists();
testEasJsonExists();
console.log('Tous les tests de l\'application mobile passent.');
