
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';
import { Tabs } from 'expo-router';
import type { ColorValue } from 'react-native';

type Ikon = { color: ColorValue | null; size: number };

const ikon = (name: string) =>
  function TabIcon({ color, size }: Ikon) {
    return (
      <FontAwesome6
        name={name as any}
        size={size}
        color={color ?? '#1f5f3a'}
        iconStyle="solid"
      />
    );
  };

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#1f5f3a' }}>
      <Tabs.Screen name="index" options={{ title: 'Beranda', tabBarIcon: ikon('house') }} />
      <Tabs.Screen name="lokasi" options={{ title: 'Data Pasar', tabBarIcon: ikon('list') }} />
      <Tabs.Screen name="mapwebview" options={{ title: 'Peta Leaflet', tabBarIcon: ikon('map-location-dot') }} />
      <Tabs.Screen name="gmap" options={{ title: 'Google Maps', tabBarIcon: ikon('location-dot') }} />
      <Tabs.Screen name="forminputlocation" options={{ title: 'Tambah Data', tabBarIcon: ikon('circle-plus') }} />
    </Tabs>
  );
}
