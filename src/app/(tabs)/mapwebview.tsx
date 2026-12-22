import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { WebView } from 'react-native-webview';

// Jalur relatif dari src/app/(tabs) ke assets/html
const webmap = require('../../../assets/html/map.html');

export default function MapWebViewScreen() {
  return (
    <View style={styles.container}>
      <WebView
        style={styles.webview}
        source={webmap}
        onError={(e) => console.warn('WebView error:', e.nativeEvent.description)}
        onHttpError={(e) => console.warn('WebView HTTP error:', e.nativeEvent.statusCode)}
      />
      <TouchableOpacity style={styles.fab} onPress={() => router.push('/forminputlocation')}>
        <FontAwesome6 name="plus" size={24} iconStyle="solid" color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, marginTop: Constants.statusBarHeight },
  webview: { flex: 1 },
  fab: {
    position: 'absolute',
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    right: 20,
    bottom: 90,
    backgroundColor: '#1f5f3a',
    borderRadius: 30,
    elevation: 8,
  },
});
