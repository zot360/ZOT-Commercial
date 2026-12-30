import SellerStorefront from '@/components/SellerStorefront';

interface PageProps {
  params: { sellerId: string };
}

export default async function SellerPage({ params }: PageProps) {
  const sellerId = params.sellerId;
  const sellerName = `Boutique ${sellerId}`;
  const products = [];

  return (
    <main className="zot-seller-page">
      <SellerStorefront sellerId={sellerId} sellerName={sellerName} products={products} />
    </main>
  );
}
