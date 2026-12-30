export class FedaPayService {
  constructor({ fedapay, sellerSubscriptionService }) {
    this.fedapay = fedapay;
    this.sellerSubscriptionService = sellerSubscriptionService;
  }

  async createTransaction({ sellerId, planId, amount, currency, description }) {
    const transaction = await this.fedapay.transaction.create({
      amount,
      currency,
      description,
      metadata: { sellerId, planId },
    });
    return { transactionId: transaction.id, redirectUrl: transaction.redirect_url };
  }

  async verifyTransaction({ transactionId, sellerId, planId }) {
    const transaction = await this.fedapay.transaction.get(transactionId);
    if (transaction.status === 'completed') {
      await this.sellerSubscriptionService.activateSubscription(sellerId, planId, transactionId);
    }
    return transaction;
  }
}
