export const extensions = [
  {
    id: 'analytics-dashboard',
    name: 'Analytics Dashboard',
    version: '1.0.0',
    description: 'Tableau de bord des ventes et visites',
    priceCents: 0,
    category: 'analytics',
  },
  {
    id: 'promo-codes',
    name: 'Codes promo',
    version: '1.0.0',
    description: 'Création et gestion de codes de réduction',
    priceCents: 4900,
    category: 'marketing',
  },
  {
    id: 'shipping-calculator',
    name: 'Calculateur d\'expédition',
    version: '1.0.0',
    description: 'Calcul des frais de port en temps réel',
    priceCents: 0,
    category: 'logistics',
  },
];

export function getExtensionById(id) {
  return extensions.find((e) => e.id === id);
}
