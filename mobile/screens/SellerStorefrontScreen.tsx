import { View, Text, FlatList } from 'react-native';
import ProductItem from '../components/ProductItem';

interface Product {
  id: string;
  title: string;
  priceCents: number;
  seller: string;
}

interface Params {
  sellerId: string;
}

export default function SellerStorefrontScreen({ route }: { route: { params: Params } }) {
  const sellerId = route.params?.sellerId || 'inconnu';
  const PRODUCTS: Product[] = [
    { id: '1', title: 'Produit boutique', priceCents: 4900, seller: sellerId },
  ];

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Vitrine — {sellerId}</Text>
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductItem product={item} />}
      />
    </View>
  );
}
