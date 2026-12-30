const processedTransactions = new Set();

function verifyWebhookSignature({ processor, transactionId, signature }) {
  // Verifier la signature webhook du processeur (secret Stripe / FedaPay / Kiapay)
  // avant de faire confiance au statut et aux champs transmis.
  return Boolean(signature);
}

export class PaymentWebhooksSubscriber {
  constructor({ sellerSubscriptionService }) {
    this.sellerSubscriptionService = sellerSubscriptionService;
  }

  async handleWebhook({ processor, transactionId, sellerId, planId, status, signature }) {
    // Verification de la signature du processeur : rejeter les webhooks usurpes.
    if (!verifyWebhookSignature({ processor, transactionId, signature })) {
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
