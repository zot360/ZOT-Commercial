export class Product {
  id = '';
  sellerId = '';
  title = '';
  description = '';
  priceCents = 0;
  currency = 'USD';
  isPublished = false; // true uniquement si le vendeur est abonné et actif
  createdAt = new Date();
  updatedAt = new Date();
}
