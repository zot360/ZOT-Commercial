import { View, Text, TextInput, Button } from 'react-native';
import { useAuth } from '../lib/auth';

export default function LoginScreen() {
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Connexion</Text>
      <TextInput placeholder="Email" style={{ borderWidth: 1, padding: 8, marginVertical: 8 }} />
      <TextInput placeholder="Mot de passe" secureTextEntry style={{ borderWidth: 1, padding: 8, marginVertical: 8 }} />
      <Button title="Se connecter" onPress={() => {}} />
    </View>
  );
}
