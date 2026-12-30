const processedTransactions = new Set();

export class PaymentWebhooksSubscriber {
  constructor({ sellerSubscriptionService }) {
    this.sellerSubscriptionService = sellerSubscriptionService;
  }

  async handleWebhook({ processor, transactionId, sellerId, planId, status }) {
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
