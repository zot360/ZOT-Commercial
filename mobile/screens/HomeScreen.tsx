import { View, Text, FlatList } from 'react-native';
import ProductItem from '../components/ProductItem';

interface Product {
  id: string;
  title: string;
  priceCents: number;
  seller: string;
}

const PRODUCTS: Product[] = [
  { id: '1', title: 'Montre connectée ZOT', priceCents: 12900, seller: 'TechVente' },
  { id: '2', title: 'Casque audio premium', priceCents: 8900, seller: 'SonPlus' },
];

export default function HomeScreen() {
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Accueil</Text>
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductItem product={item} />}
      />
    </View>
  );
}
