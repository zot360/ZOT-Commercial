import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
import SellerStorefrontScreen from './screens/SellerStorefrontScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Accueil" component={HomeScreen} />
        <Tab.Screen name="Connexion" component={LoginScreen} />
        <Tab.Screen name="Vitrine" component={SellerStorefrontScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
