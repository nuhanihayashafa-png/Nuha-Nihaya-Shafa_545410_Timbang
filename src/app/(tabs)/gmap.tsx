import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';
import {
  KOMODITAS,
  KomoditasKey,
  WARNA,
  hitungBatas,
  kelasHarga,
  parseKoordinat,
  rupiah,
} from '@/lib/pangan';
import { usePasar } from '@/lib/use-pasar';
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function MapScreen() {
  const { data, loading } = usePasar();
  const [kom, setKom] = useState<KomoditasKey>('beras');
  const insets = useSafeAreaInsets();

  if (loading) {
    return (
      <View style={s.tengah}>
        <ActivityIndicator size="large" color="#1f5f3a" />
        <Text>Memuat data pasar...</Text>
      </View>
    );
  }

  const info = KOMODITAS.find((k) => k.key === kom)!;
  const nilai = data.map((p) => p.harga[kom]).filter((v): v is number => v != null);
  const batas = hitungBatas(nilai);

  return (
    <View style={s.container}>
      {/* Titik awal peta: Daerah Istimewa Yogyakarta */}
      <MapView
        style={s.map}
        initialRegion={{ latitude: -7.85, longitude: 110.4, latitudeDelta: 0.6, longitudeDelta: 0.6 }}
        zoomControlEnabled
      >
        {data.map((p) => {
          const t = parseKoordinat(p.coordinates);
          if (!t) return null;
          const kelas = kelasHarga(p.harga[kom], batas);
          return (
            <Marker
              key={`${p.id}-${kom}-${kelas}`}
              coordinate={t}
              title={p.nama}
              description={`${info.label} ${rupiah(p.harga[kom])} per ${info.satuan} (data per ${p.tanggalData})`}
              pinColor={WARNA[kelas]}
            />
          );
        })}
      </MapView>

      {/* Filter komoditas */}
      <View style={[s.atas, { top: insets.top + 8 }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {KOMODITAS.map((k) => (
            <TouchableOpacity key={k.key} onPress={() => setKom(k.key)} style={[s.chip, kom === k.key && s.chipOn]}>
              <Text style={[s.chipText, kom === k.key && s.chipTextOn]}>{k.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Legenda */}
      <View style={s.legenda}>
        <Text style={s.legendaJudul}>{info.label}, harga per {info.satuan}</Text>
        {batas ? (
          <>
            <Baris warna={WARNA.murah} teks={`Murah, di bawah ${rupiah(batas[0])}`} />
            <Baris warna={WARNA.sedang} teks={`Sedang, ${rupiah(batas[0])} hingga di bawah ${rupiah(batas[1])}`} />
            <Baris warna={WARNA.mahal} teks={`Mahal, ${rupiah(batas[1])} ke atas`} />
          </>
        ) : (
          <Text style={s.legendaIsi}>Data belum cukup untuk dibagi menjadi tiga kelas.</Text>
        )}
      </View>

      {/* Tombol tambah data */}
      <TouchableOpacity style={s.fab} onPress={() => router.push('/forminputlocation')}>
        <FontAwesome6 name="plus" size={24} iconStyle="solid" color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

function Baris({ warna, teks }: { warna: string; teks: string }) {
  return (
    <View style={s.baris}>
      <View style={[s.titik, { backgroundColor: warna }]} />
      <Text style={s.legendaIsi}>{teks}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  tengah: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  map: { width: '100%', height: '100%' },
  atas: { position: 'absolute', left: 12, right: 12 },
  chip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 18, backgroundColor: '#ffffff', elevation: 4 },
  chipOn: { backgroundColor: '#1f5f3a' },
  chipText: { color: '#17261d', fontWeight: '600' },
  chipTextOn: { color: '#ffffff' },
  legenda: { position: 'absolute', left: 12, right: 88, bottom: 20, backgroundColor: '#ffffff', borderRadius: 8, padding: 10, elevation: 6 },
  legendaJudul: { fontWeight: '700', color: '#17261d', marginBottom: 4 },
  legendaIsi: { fontSize: 12, color: '#33443a' },
  baris: { flexDirection: 'row', alignItems: 'center', marginTop: 3 },
  titik: { width: 10, height: 10, borderRadius: 5, marginRight: 6 },
  fab: {
    position: 'absolute', width: 56, height: 56, alignItems: 'center', justifyContent: 'center',
    right: 20, bottom: 20, backgroundColor: '#1f5f3a', borderRadius: 30, elevation: 8,
  },
});
