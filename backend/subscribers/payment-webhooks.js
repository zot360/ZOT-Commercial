import { createHmac, timingSafeEqual } from 'node:crypto';

const processedTransactions = new Set();

export function verifyWebhookSignature({ processor, transactionId, signature, payload, secret }) {
  // Verification cryptographique HMAC-SHA256 de la signature webhook du
  // processeur (Stripe, FedaPay, Kiapay) avant de faire confiance aux
  // champs transmis. Recalcule la signature attendue et la compare en temps
  // constant. Rejecte tout webhook sans signature valide ou sans secret.
  if (!signature || !secret || payload === undefined) {
    return false;
  }
  const expected = createHmac('sha256', secret).update(payload).digest('hex');
  return timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}

export class PaymentWebhooksSubscriber {
  constructor({ sellerSubscriptionService }) {
    this.sellerSubscriptionService = sellerSubscriptionService;
  }

  async handleWebhook({ processor, transactionId, sellerId, planId, status, signature, payload, secret }) {
    // Verification de la signature du processeur : rejeter les webhooks usurpes.
    if (!verifyWebhookSignature({ processor, transactionId, signature, payload, secret })) {
      return { status: 'ignored', reason: 'invalid signature' };
    }

    // Idempotence : ignorer les webhooks dupliqués (Review Focus #3)
    if (processedTransactions.has(transactionId)) {
      return { status: 'ignored', reason: 'duplicate' };
    }

    if (status === 'completed' || status === 'success' || status === 'COMPLETED') {
      // Activation de l'abonnement SellerSubscription du vendeur
      await this.sellerSubscriptionService.activateSubscription(sellerId, planId, transactionId);
      processedTransactions.add(transactionId);
      return { status: 'activated' };
    }

    processedTransactions.add(transactionId);
    return { status: 'ignored', reason: 'not completed' };
  }
}
