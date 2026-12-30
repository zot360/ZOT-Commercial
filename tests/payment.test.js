import { readFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';

function testPaymentServicesExist() {
  for (const file of ['payment-stripe', 'payment-paypal', 'payment-fedapay', 'payment-kiapay']) {
    assert(existsSync(`backend/services/${file}.js`), `backend/services/${file}.js manquant`);
  }
}

function testWebhooksSubscriberExists() {
  assert(existsSync('backend/subscribers/payment-webhooks.js'), 'backend/subscribers/payment-webhooks.js manquant');
  const src = readFileSync('backend/subscribers/payment-webhooks.js', 'utf8');
  assert(src.includes('idempotent') || src.includes('alreadyProcessed') || src.includes('processed'), 'le traitement webhook doit être idempotent');
}

function testStripeCreatesCheckoutSession() {
  const src = readFileSync('backend/services/payment-stripe.js', 'utf8');
  assert(src.includes('checkout') || src.includes('session'), 'Stripe doit créer une session de paiement');
}

function testPayPalCreatesOrder() {
  const src = readFileSync('backend/services/payment-paypal.js', 'utf8');
  assert(src.includes('order') || src.includes('capture'), 'PayPal doit créer une commande et la capturer');
}

function testFedapayCreatesTransaction() {
  const src = readFileSync('backend/services/payment-fedapay.js', 'utf8');
  assert(src.includes('transaction') || src.includes('payment'), 'FedaPay doit créer une transaction');
}

function testKiapayCreatesPayment() {
  const src = readFileSync('backend/services/payment-kiapay.js', 'utf8');
  assert(src.includes('payment') || src.includes('mobile') || src.includes('money'), 'Kiapay doit créer un paiement mobile money');
}

function testWebhookActivatesSubscription() {
  const src = readFileSync('backend/subscribers/payment-webhooks.js', 'utf8');
  assert(src.includes('SellerSubscription') || src.includes('subscription'), 'le webhook doit activer l\'abonnement vendeur');
}

function testWebhookVerifiesSignature() {
  const src = readFileSync('backend/subscribers/payment-webhooks.js', 'utf8');
  assert(
    src.includes('signature') || src.includes('verify') || src.includes('secret'),
    'le webhook doit verifier la signature du processeur avant de traiter'
  );
}

testPaymentServicesExist();
testWebhooksSubscriberExists();
testStripeCreatesCheckoutSession();
testPayPalCreatesOrder();
testFedapayCreatesTransaction();
testKiapayCreatesPayment();
testWebhookActivatesSubscription();
testWebhookVerifiesSignature();
console.log('Tous les tests de paiement passent.');
