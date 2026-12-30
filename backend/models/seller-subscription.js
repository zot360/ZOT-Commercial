export class SellerSubscription {
  id = '';
  sellerId = '';
  planId = '';
  status = 'pending'; // pending, active, expired
  paidAt = null;
  expiresAt = null;
  createdAt = new Date();
  updatedAt = new Date();
}
