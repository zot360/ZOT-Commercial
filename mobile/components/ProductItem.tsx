import { View, Text } from 'react-native';

interface ProductItemProps {
  product: {
    id: string;
    title: string;
    priceCents: number;
    seller: string;
  };
}

export default function ProductItem({ product }: ProductItemProps) {
  return (
    <View style={{ padding: 12, borderWidth: 1, marginVertical: 6 }}>
      <Text style={{ fontWeight: 'bold' }}>{product.title}</Text>
      <Text>{product.seller}</Text>
      <Text>{(product.priceCents / 100).toFixed(2)} €</Text>
    </View>
  );
}
