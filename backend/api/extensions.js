import { Router } from 'express';

export default function extensionsRoutes({ sellerService, extensionInstaller }) {
  const router = new Router();

  // Installation d'une extension : refusée si le vendeur n'est pas abonné/actif
  router.post('/admin/sellers/me/extensions/install', async (req, res) => {
    const sellerId = req.user?.id;
    const { extensionId } = req.body;

    const seller = await sellerService.getSeller(sellerId);
    if (!seller || seller.subscriptionStatus !== 'active') {
      return res.status(403).json({ error: 'Abonnement vendeur inactif — installation d\'extension refusée' });
    }

    const result = await extensionInstaller.installExtension({ sellerId, extensionId });
    return res.status(201).json({ result });
  });

  return router;
}
