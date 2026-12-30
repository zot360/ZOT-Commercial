import { readFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';

function testCiWorkflowExists() {
  assert(existsSync('.github/workflows/ci.yml'), '.github/workflows/ci.yml manquant');
  const src = readFileSync('.github/workflows/ci.yml', 'utf8');
  assert(src.includes('test') || src.includes('lint') || src.includes('build'), 'la CI doit exécuter des tests ou un build');
}

function testReleaseWorkflowExists() {
  assert(existsSync('.github/workflows/release.yml'), '.github/workflows/release.yml manquant');
  const src = readFileSync('.github/workflows/release.yml', 'utf8');
  assert(src.includes('android') || src.includes('eas') || src.includes('apk'), 'le workflow release doit cibler Android/Play Store');
}

function testPlayStoreListingExists() {
  assert(existsSync('mobile/play-store-listing.md'), 'mobile/play-store-listing.md manquant');
  const src = readFileSync('mobile/play-store-listing.md', 'utf8');
  assert(src.length > 100, 'la documentation Play Store doit être renseignée');
}

testCiWorkflowExists();
testReleaseWorkflowExists();
testPlayStoreListingExists();
console.log('Tous les tests de CI et release passent.');
