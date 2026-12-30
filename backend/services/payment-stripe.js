export class StripeService {
  constructor({ stripe, sellerSubscriptionService }) {
    this.stripe = stripe;
    this.sellerSubscriptionService = sellerSubscriptionService;
  }

  async createCheckoutSession({ sellerId, planId, successUrl, cancelUrl }) {
    const session = await this.stripe.checkout.sessions.create({
      mode: 'subscription',
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: { sellerId, planId },
    });
    return { sessionId: session.id, url: session.url };
  }

  async handleCheckoutCompleted({ session }) {
    const { sellerId, planId } = session.metadata || {};
    await this.sellerSubscriptionService.activateSubscription(sellerId, planId, session.id);
  }
}
