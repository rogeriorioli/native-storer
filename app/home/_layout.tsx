import { Tabs } from 'expo-router';
import { ShoppingCart, ShoppingBag } from 'lucide-react-native';
import { useCartStore } from '../../src/store/useCartStore';
import { translations } from '../../src/constants/translations';

export default function TabsLayout() {
  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        headerShown: true,
        headerStyle: {
          backgroundColor: '#fff',
        },
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: translations.tabs.store,
          tabBarLabel: translations.tabs.store,
          tabBarIcon: ({ color, size }) => <ShoppingBag color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: translations.screens.cart.title,
          tabBarLabel: translations.tabs.cart,
          tabBarBadge: totalItems > 0 ? totalItems : undefined,
          tabBarBadgeStyle: { backgroundColor: '#FF3B30', fontSize: 11 },
          tabBarIcon: ({ color, size }) => <ShoppingCart color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
