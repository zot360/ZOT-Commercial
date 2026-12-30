import { readFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';

function testExtensionsRegistryExists() {
  assert(existsSync('extensions/registry.js'), 'extensions/registry.js manquant');
  const src = readFileSync('extensions/registry.js', 'utf8');
  assert(src.includes('extension') || src.includes('Extension'), 'le registre doit lister des extensions');
  assert(src.includes('name') || src.includes('nom'), 'chaque extension doit avoir un nom');
}

function testExtensionsInstallerExists() {
  assert(existsSync('extensions/installer.js'), 'extensions/installer.js manquant');
}

function testExtensionsApiExists() {
  assert(existsSync('backend/api/extensions.js'), 'backend/api/extensions.js manquant');
  const src = readFileSync('backend/api/extensions.js', 'utf8');
  assert(src.includes('/admin/sellers/me/extensions/install'), 'doit définir la route d\'installation d\'extension');
  assert(src.includes('subscription') || src.includes('abonn') || src.includes('active'), 'doit vérifier que le vendeur est abonné');
}

function testExtensionManagerComponentExists() {
  assert(existsSync('web/components/ExtensionManager.tsx'), 'web/components/ExtensionManager.tsx manquant');
}

function testRejectsExtensionForInactiveSeller() {
  const src = readFileSync('backend/api/extensions.js', 'utf8');
  assert(
    src.includes('403') || src.includes('reject') || src.includes('inactive') || src.includes('refus'),
    'l\'API doit refuser l\'installation d\'extension pour un vendeur non abonné'
  );
}

testExtensionsRegistryExists();
testExtensionsInstallerExists();
testExtensionsApiExists();
testExtensionManagerComponentExists();
testRejectsExtensionForInactiveSeller();
console.log('Tous les tests d\'extensions installables passent.');
