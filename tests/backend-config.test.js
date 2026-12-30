import { readFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';

function testMedusaConfigDeclaresPostgresDatabase() {
  assert(existsSync('backend/medusa-config.js'), 'backend/medusa-config.js manquant');
  const src = readFileSync('backend/medusa-config.js', 'utf8');
  assert(src.includes('postgresql'), 'medusa-config doit pointer vers PostgreSQL');
}

function testDataSourceExportsPostgresType() {
  assert(existsSync('backend/data-source.js'), 'backend/data-source.js manquant');
  const src = readFileSync('backend/data-source.js', 'utf8');
  assert(src.includes('postgres') || src.includes('postgresql'), 'data-source doit utiliser postgres');
}

function testSellerSubscriptionSubscriberExists() {
  assert(existsSync('backend/subscribers/seller-subscription.js'), 'backend/subscribers/seller-subscription.js manquant');
  const src = readFileSync('backend/subscribers/seller-subscription.js', 'utf8');
  assert(src.includes('SellerSubscription'), 'doit référencer SellerSubscription');
}

function testEntitiesDefined() {
  assert(existsSync('backend/models/seller.js'), 'backend/models/seller.js manquant');
  assert(existsSync('backend/models/seller-subscription.js'), 'backend/models/seller-subscription.js manquant');
  assert(existsSync('backend/models/subscription-plan.js'), 'backend/models/subscription-plan.js manquant');
}

testMedusaConfigDeclaresPostgresDatabase();
testDataSourceExportsPostgresType();
testSellerSubscriptionSubscriberExists();
testEntitiesDefined();
console.log('Tous les tests de config backend passent.');
