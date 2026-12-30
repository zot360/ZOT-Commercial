interface ProductCardProps {
  product: {
    id: string;
    title: string;
    priceCents: number;
    seller: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="zot-product-card">
      <h3 className="zot-product-title">{product.title}</h3>
      <p className="zot-product-seller">Par {product.seller}</p>
      <span className="zot-product-price">
        {(product.priceCents / 100).toFixed(2)} €
      </span>
    </article>
  );
}
