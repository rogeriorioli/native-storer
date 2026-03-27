import React, { useRef, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import { useCartStore } from '../src/store/useCartStore';
import { useRouter } from 'expo-router';
import { translations } from '../src/constants/translations';

export default function CheckoutScreen() {
  const { items, getTotal, clearCart } = useCartStore();
  const router = useRouter();
  const webViewRef = useRef<WebView>(null);
  const [loading, setLoading] = useState(true);

  const total = getTotal();

  const checkoutHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; padding: 20px; background-color: #f8f9fa; }
          .container { max-width: 600px; margin: 0 auto; background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
          h1 { color: #1a1a1a; font-size: 24px; margin-bottom: 20px; text-align: center; }
          .summary { border-top: 1px solid #eee; margin-top: 20px; padding-top: 20px; }
          .item { display: flex; align-items: center; margin-bottom: 15px; color: #444; gap: 12px; }
          .item img { width: 50px; height: 50px; object-fit: contain; border-radius: 4px; border: 1px solid #eee; }
          .item-info { flex: 1; }
          .total { font-weight: bold; font-size: 20px; color: #007aff; margin-top: 20px; display: flex; justify-content: space-between; }
          button { background-color: #007aff; color: white; border: none; padding: 15px; width: 100%; border-radius: 8px; font-size: 18px; font-weight: bold; cursor: pointer; margin-top: 30px; transition: background 0.2s; }
          button:active { background-color: #0056b3; }
          .error-btn { background-color: #ff3b30; margin-top: 10px; }
          #cart-items { margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>${translations.screens.checkout.webTitle}</h1>
          <div id="cart-content">
            <p style="text-align: center; color: #888;">${translations.screens.checkout.waiting}</p>
          </div>
          <div class="summary">
            <div id="cart-items"></div>
            <div class="total">
              <span>${translations.common.total}</span>
              <span id="total-amount">$0.00</span>
            </div>
          </div>
          <button id="pay-button" onclick="completePurchase()">${translations.screens.checkout.payNow}</button>
          <button id="error-button" class="error-btn" onclick="triggerError()">${translations.screens.checkout.simulateError}</button>
        </div>

        <script>
          // Notify App that WebView is ready
          window.onload = function() {
            window.ReactNativeWebView.postMessage(JSON.stringify({
              type: 'WEBVIEW_READY'
            }));
          };

          // App -> Web: Communication handler
          window.addEventListener('message', function(event) {
            try {
              const data = JSON.parse(event.data);
              if (data.type === 'CHECKOUT_STARTED') {
                renderCart(data.payload);
              }
            } catch (e) {
              console.error('Failed to parse message from App', e);
            }
          });

          function renderCart(payload) {
            const itemsDiv = document.getElementById('cart-items');
            const totalSpan = document.getElementById('total-amount');
            const contentDiv = document.getElementById('cart-content');
            
            contentDiv.innerHTML = '<p style="text-align: center; color: #4caf50;">' + '${translations.screens.checkout.sync}' + '</p>';
            itemsDiv.innerHTML = payload.items.map(item => 
              '<div class="item">' +
                '<img src="' + item.image + '" alt="' + item.title + '" />' +
                '<div class="item-info">' +
                  '<div style="font-weight: 500;">' + item.quantity + 'x ' + item.title + '</div>' +
                  '<div style="font-size: 14px; color: #888;">$' + (item.price * item.quantity).toFixed(2) + '</div>' +
                '</div>' +
              '</div>'
            ).join('');
            
            totalSpan.innerText = '$' + payload.total.toFixed(2);
          }

          function completePurchase() {
            // Web -> App: Communication
            window.ReactNativeWebView.postMessage(JSON.stringify({
              type: 'PURCHASE_COMPLETED',
              payload: { transactionId: 'TX-' + Math.random().toString(36).substr(2, 9) }
            }));
          }

          function triggerError() {
            // Web -> App: Communication
            window.ReactNativeWebView.postMessage(JSON.stringify({
              type: 'ERROR',
              message: 'Payment Gateway Timeout (Simulated)'
            }));
          }
        </script>
      </body>
    </html>
  `;

  const onMessage = (event: WebViewMessageEvent) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      console.log('Received from Web:', data);

      switch (data.type) {
        case 'WEBVIEW_READY':
          sendCartData();
          break;
        case 'PURCHASE_COMPLETED':
          Alert.alert(translations.screens.checkout.successHeader, `${translations.screens.checkout.successBody}${data.payload.transactionId}`, [
            {
              text: translations.common.ok,
              onPress: () => {
                clearCart();
                router.replace('/');
              },
            },
          ]);
          break;
        case 'ERROR':
          Alert.alert(translations.screens.checkout.errorHeader, data.message);
          break;
        default:
          console.warn('Unknown message type:', data.type);
      }
    } catch (err) {
      console.error('Failed to parse web message:', err);
    }
  };

  const sendCartData = () => {
    const message = JSON.stringify({
      type: 'CHECKOUT_STARTED',
      payload: {
        items: items.map(i => ({ title: i.title, price: i.price, quantity: i.quantity, image: i.image })),
        total: total,
      },
    });
    webViewRef.current?.postMessage(message);
  };

  const onLoad = () => {
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <WebView
        ref={webViewRef}
        originWhitelist={['*']}
        source={{ html: checkoutHtml }}
        onMessage={onMessage}
        onLoad={onLoad}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        renderLoading={() => (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color="#007AFF" />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  webview: {
    flex: 1,
  },
  loading: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});
