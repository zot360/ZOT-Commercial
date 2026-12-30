import ProductCard from '@/components/ProductCard';

interface Product {
  id: string;
  title: string;
  priceCents: number;
  seller: string;
}

const FEATURED_PRODUCTS: Product[] = [
  { id: '1', title: 'Montre connectée ZOT', priceCents: 12900, seller: 'TechVente' },
  { id: '2', title: 'Casque audio premium', priceCents: 8900, seller: 'SonPlus' },
  { id: '3', title: 'Montre sport étanche', priceCents: 5900, seller: 'SportPro' },
];

export default function HomePage() {
  return (
    <main className="zot-home zot-animate-fade">
      <section className="zot-hero">
        <h1>ZOT-Commercial</h1>
        <p>La place de marché des vendeurs indépendants</p>
      </section>
      <section className="zot-products">
        <h2>Produits en vedette</h2>
        {FEATURED_PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </section>
    </main>
  );
}
