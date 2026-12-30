interface Product {
  id: string;
  title: string;
  description: string;
  priceCents: number;
  currency: string;
  isPublished: boolean;
}

interface SellerStorefrontProps {
  sellerId: string;
  sellerName: string;
  products: Product[];
}

export default function SellerStorefront({ sellerId, sellerName, products }: SellerStorefrontProps) {
  const publishedProducts = products.filter((p) => p.isPublished);
  return (
    <section className="zot-storefront">
      <h1 className="zot-storefront-title">{sellerName}</h1>
      <div className="zot-storefront-grid">
        {publishedProducts.map((p) => (
          <article key={p.id} className="zot-product-card">
            <h2 className="zot-product-title">{p.title}</h2>
            <p className="zot-product-description">{p.description}</p>
            <span className="zot-product-price">
              {(p.priceCents / 100).toFixed(2)} {p.currency}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
