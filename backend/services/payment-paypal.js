export class PayPalService {
  constructor({ paypal, sellerSubscriptionService }) {
    this.paypal = paypal;
    this.sellerSubscriptionService = sellerSubscriptionService;
  }

  async createOrder({ sellerId, planId, amount, currency }) {
    const order = await this.paypal.orders.create({
      intent: 'CAPTURE',
      purchase_units: [{ amount: { currency_code: currency, value: amount }, custom_id: sellerId }],
    });
    return { orderId: order.id, approvalUrl: order.links.find((l) => l.rel === 'approve')?.href };
  }

  async captureOrder({ orderId, sellerId, planId }) {
    const capture = await this.paypal.orders.capture(orderId);
    if (capture.status === 'COMPLETED') {
      await this.sellerSubscriptionService.activateSubscription(sellerId, planId, capture.id);
    }
    return capture;
  }
}
