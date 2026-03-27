import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import OfflineBanner from '../src/components/OfflineBanner';
import Toast from '../src/components/Toast';
import { translations } from '../src/constants/translations';

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <OfflineBanner />
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: '#fff',
            },
            headerTintColor: '#000',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen name="home" options={{ headerShown: false }} />
          <Stack.Screen name="product/[id]" options={{ title: translations.screens.productDetail.title }} />
          <Stack.Screen name="checkout" options={{ title: translations.screens.checkout.title, presentation: 'modal' }} />
        </Stack>
        <Toast />
        <StatusBar style="auto" />
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
