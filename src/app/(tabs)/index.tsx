import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { rupiah } from '@/lib/pangan';
import { usePasar } from '@/lib/use-pasar';

const MENU = [
  { label: 'Peta harga', info: 'Sebaran harga menurut kelas', icon: 'map-location-dot', path: '/mapwebview' },
  { label: 'Daftar pasar', info: 'Urut termurah atau terdekat', icon: 'list', path: '/lokasi' },
  { label: 'Tambah data', info: 'Catat harga dan koordinat', icon: 'plus', path: '/forminputlocation' },
] as const;

export default function HomeScreen() {
  const { data, loading } = usePasar();
  const beras = data.map((p) => p.harga.beras).filter((v): v is number => v != null);
  const rata = beras.length
    ? Math.round(beras.reduce((a, b) => a + b, 0) / beras.length)
    : undefined;
  const termurah = beras.length ? Math.min(...beras) : undefined;

  const STATISTIK = [
    { label: 'Pasar tercatat', nilai: loading ? '-' : String(data.length) },
    { label: 'Rata-rata beras per kg', nilai: rupiah(rata) },
    { label: 'Beras termurah per kg', nilai: rupiah(termurah) },
  ];

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.title}>Timbang</Text>
          <Text style={styles.subtitle}>Peta harga pangan pasar tradisional DIY</Text>
        </View>

        <View style={styles.body}>
          <Text style={styles.heading}>Ringkasan</Text>
          <View style={styles.box}>
            {STATISTIK.map((s, i) => (
              <View key={s.label} style={[styles.statRow, i > 0 && styles.line]}>
                <Text style={styles.statLabel}>{s.label}</Text>
                <Text style={styles.statValue}>{s.nilai}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.heading}>Menu</Text>
          <View style={styles.box}>
            {MENU.map((m, i) => (
              <Pressable
                key={m.path}
                onPress={() => router.push(m.path)}
                style={({ pressed }) => [styles.menuRow, i > 0 && styles.line, pressed && styles.pressed]}>
                <View style={styles.icon}>
                  <FontAwesome6 name={m.icon} size={18} iconStyle="solid" color="#fff" />
                </View>
                <View style={styles.menuText}>
                  <Text style={styles.menuLabel}>{m.label}</Text>
                  <Text style={styles.menuInfo}>{m.info}</Text>
                </View>
                <Text style={styles.arrow}>›</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.author}>
            <Text style={styles.name}>Nuha Nihaya Shafa</Text>
            <Text style={styles.small}>24/545410/SV/25677 · PGPBL A</Text>
            <Text style={styles.small}>Sekolah Vokasi Universitas Gadjah Mada</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#1f5f3a' },
  scroll: { flexGrow: 1, backgroundColor: '#f4f5f4' },
  header: { backgroundColor: '#1f5f3a', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 24 },
  title: { fontSize: 28, fontWeight: '700', color: '#fff' },
  subtitle: { fontSize: 14, color: '#dbe7df', marginTop: 4 },
  body: { padding: 20, paddingBottom: 100 },
  heading: { fontSize: 14, fontWeight: '700', color: '#333', marginBottom: 8 },
  box: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#d6d9d7', marginBottom: 24 },
  line: { borderTopWidth: 1, borderTopColor: '#d6d9d7' },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14 },
  statLabel: { fontSize: 14, color: '#555' },
  statValue: { fontSize: 17, fontWeight: '700', color: '#111' },
  menuRow: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  pressed: { backgroundColor: '#eef1ef' },
  icon: { width: 40, height: 40, backgroundColor: '#1f5f3a', alignItems: 'center', justifyContent: 'center' },
  menuText: { flex: 1, marginLeft: 14 },
  menuLabel: { fontSize: 16, fontWeight: '600', color: '#111' },
  menuInfo: { fontSize: 13, color: '#666', marginTop: 2 },
  arrow: { fontSize: 22, color: '#888' },
  author: { borderTopWidth: 1, borderTopColor: '#d6d9d7', paddingTop: 16 },
  name: { fontSize: 14, fontWeight: '700', color: '#111' },
  small: { fontSize: 13, color: '#666', marginTop: 2 },
});