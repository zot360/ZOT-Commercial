export class KiapayService {
  constructor({ kiapay, sellerSubscriptionService }) {
    this.kiapay = kiapay;
    this.sellerSubscriptionService = sellerSubscriptionService;
  }

  async createPayment({ sellerId, planId, amount, phoneNumber, currency }) {
    const payment = await this.kiapay.payment.create({
      amount,
      phone_number: phoneNumber,
      currency,
      metadata: { sellerId, planId },
    });
    return { paymentId: payment.id, status: payment.status };
  }

  async checkPaymentStatus({ paymentId, sellerId, planId }) {
    const payment = await this.kiapay.payment.get(paymentId);
    if (payment.status === 'success') {
      await this.sellerSubscriptionService.activateSubscription(sellerId, planId, paymentId);
    }
    return payment;
  }
}
