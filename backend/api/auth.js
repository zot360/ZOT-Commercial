import { Router } from 'express';

export default function authRoutes({ sellerService, customerService }) {
  const router = new Router();

  // Inscription vendeur : crée le profil vendeur avec statut en attente de paiement
  router.post('/admin/sellers/register', async (req, res) => {
    const { email, storeName, subscriptionPlanId } = req.body;
    const seller = await sellerService.createSeller({
      email,
      storeName,
      subscriptionStatus: 'pending', // pending_payment jusqu'au premier paiement
      subscriptionPlanId,
    });
    return res.status(201).json({ seller, status: 'pending_payment' });
  });

  // Connexion acheteur : renvoie une session / token
  router.post('/store/customers/login', async (req, res) => {
    const { email, password } = req.body;
    const customer = await customerService.authenticate(email, password);
    const token = await customerService.generateSessionToken(customer.id);
    return res.json({ customer, token });
  });

  return router;
}
