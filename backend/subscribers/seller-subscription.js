export default class SellerSubscriptionSubscriber {
  constructor({ eventBusService }) {
    this.eventBusService = eventBusService;
    this.eventBusService.subscribe('payment.captured', this.handlePaymentCaptured.bind(this));
    this.eventBusService.subscribe('payment.failed', this.handlePaymentFailed.bind(this));
  }

  async handlePaymentCaptured({ data }) {
    // Activer l'abonnement vendeur suite à un paiement confirmé
  }

  async handlePaymentFailed({ data }) {
    // Suspendre l'accès vendeur en cas d'échec de paiement
  }
}

export const subscriber = {
  subscribe: (eventBusService) => new SellerSubscriptionSubscriber({ eventBusService }),
};
