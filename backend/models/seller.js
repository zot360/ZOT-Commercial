export class Seller {
  id = '';
  email = '';
  storeName = '';
  subscriptionStatus = 'pending'; // pending, active, expired
  subscriptionPlanId = null;
  createdAt = new Date();
  updatedAt = new Date();
}
