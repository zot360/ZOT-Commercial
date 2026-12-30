import { Router } from 'express';

export default function sellerProductsRoutes({ productService, sellerService }) {
  const router = new Router();

  // Lister les produits du vendeur connecté
  router.get('/admin/sellers/me/products', async (req, res) => {
    const sellerId = req.user?.id;
    const products = await productService.listBySeller(sellerId);
    return res.json({ products });
  });

  // Créer un produit : rejet si le vendeur n'est pas abonné/actif
  router.post('/admin/sellers/me/products', async (req, res) => {
    const sellerId = req.user?.id;
    const seller = await sellerService.getSeller(sellerId);
    if (!seller || seller.subscriptionStatus !== 'active') {
      return res.status(403).json({ error: 'Abonnement vendeur inactif — mise en vente refusée' });
    }
    const product = await productService.createProduct({ sellerId, ...req.body });
    return res.status(201).json({ product });
  });

  // Modifier un produit
  router.patch('/admin/sellers/me/products/:id', async (req, res) => {
    const sellerId = req.user?.id;
    const seller = await sellerService.getSeller(sellerId);
    if (!seller || seller.subscriptionStatus !== 'active') {
      return res.status(403).json({ error: 'Abonnement vendeur inactif' });
    }
    const product = await productService.updateProduct(req.params.id, sellerId, req.body);
    return res.json({ product });
  });

  // Supprimer un produit
  router.delete('/admin/sellers/me/products/:id', async (req, res) => {
    const sellerId = req.user?.id;
    const seller = await sellerService.getSeller(sellerId);
    if (!seller || seller.subscriptionStatus !== 'active') {
      return res.status(403).json({ error: 'Abonnement vendeur inactif' });
    }
    await productService.deleteProduct(req.params.id, sellerId);
    return res.status(204).send();
  });

  return router;
}
