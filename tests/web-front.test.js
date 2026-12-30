import { readFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';

function testLayoutExists() {
  assert(existsSync('web/app/layout.tsx'), 'web/app/layout.tsx manquant');
}

function testHomePageExists() {
  assert(existsSync('web/app/page.tsx'), 'web/app/page.tsx manquant');
}

function testProductCardExists() {
  assert(existsSync('web/components/ProductCard.tsx'), 'web/components/ProductCard.tsx manquant');
  const src = readFileSync('web/components/ProductCard.tsx', 'utf8');
  assert(src.includes('price') || src.includes('Price'), 'ProductCard doit afficher un prix');
  assert(src.includes('seller') || src.includes('Seller'), 'ProductCard doit afficher le vendeur');
}

function testSearchBarExists() {
  assert(existsSync('web/components/SearchBar.tsx'), 'web/components/SearchBar.tsx manquant');
}

function testNavbarExists() {
  assert(existsSync('web/components/Navbar.tsx'), 'web/components/Navbar.tsx manquant');
  const src = readFileSync('web/components/Navbar.tsx', 'utf8');
  assert(src.includes('seller') || src.includes('Seller'), 'Navbar doit lier vers les vitrines vendeurs');
}

function testFooterExists() {
  assert(existsSync('web/components/Footer.tsx'), 'web/components/Footer.tsx manquant');
}

function testGlobalsCssHasDarkMode() {
  assert(existsSync('web/styles/globals.css'), 'web/styles/globals.css manquant');
  const src = readFileSync('web/styles/globals.css', 'utf8');
  assert(src.includes('dark') || src.includes('sombre') || src.includes('background'), 'globals.css doit supporter le mode sombre');
}

function testHomePageShowsProducts() {
  const src = readFileSync('web/app/page.tsx', 'utf8');
  assert(src.includes('product') || src.includes('Product'), 'la page d\'accueil doit afficher des produits');
}

function testLayoutHasHeadAndBody() {
  const src = readFileSync('web/app/layout.tsx', 'utf8');
  assert(src.includes('<head>'), 'le layout RootLayout doit definir un <head>');
  assert(src.includes('<body>'), 'le layout RootLayout doit definir un <body>');
}

testLayoutExists();
testHomePageExists();
testProductCardExists();
testSearchBarExists();
testNavbarExists();
testFooterExists();
testGlobalsCssHasDarkMode();
testHomePageShowsProducts();
testLayoutHasHeadAndBody();
console.log('Tous les tests de front web passent.');
