import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import { ambilPosisi } from '@/lib/gps';
import {
  KOMODITAS,
  KomoditasKey,
  Pasar,
  Titik,
  WARNA,
  hitungBatas,
  jarakKm,
  kelasHarga,
  parseKoordinat,
  rupiah,
  statistik,
} from '@/lib/pangan';
import { usePasar } from '@/lib/use-pasar';
import { useRouter } from 'expo-router';
import { ref, remove } from 'firebase/database';
import { useState } from 'react';
import { ActivityIndicator, Alert, FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { db } from '../../firebase';

type Urutan = 'murah' | 'dekat';

export default function DataPasarScreen() {
  const router = useRouter();
  const { data, loading } = usePasar();
  const [kom, setKom] = useState<KomoditasKey>('beras');
  const [urut, setUrut] = useState<Urutan>('murah');
  const [posisi, setPosisi] = useState<Titik | null>(null);

  // --- Hitungan untuk komoditas terpilih ---
  const info = KOMODITAS.find((k) => k.key === kom)!;
  const nilai = data.map((p) => p.harga[kom]).filter((v): v is number => v != null);
  const batas = hitungBatas(nilai);
  const stat = statistik(nilai);
  const termurah = stat ? data.find((p) => p.harga[kom] === stat.min) : undefined;

  // --- Susun daftar: tambah jarak, lalu urutkan ---
  const daftar = data
    .map((p) => {
      const t = parseKoordinat(p.coordinates);
      return { ...p, jarak: posisi && t ? jarakKm(posisi, t) : undefined };
    })
    .sort((a, b) => {
      if (urut === 'dekat' && posisi) return (a.jarak ?? 1e9) - (b.jarak ?? 1e9);
      return (a.harga[kom] ?? 1e12) - (b.harga[kom] ?? 1e12);
    });

  // --- Aksi ---
  const urutkanTerdekat = async () => {
    if (posisi) return setUrut('dekat');
    try {
      const p = await ambilPosisi();
      setPosisi({ latitude: p.latitude, longitude: p.longitude });
      setUrut('dekat');
    } catch (e: any) {
      Alert.alert('Lokasi belum didapat', e.message);
    }
  };

  const hapus = (p: Pasar) =>
    Alert.alert('Hapus data', `Hapus data ${p.nama}?`, [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () =>
          remove(ref(db, `pasar/${p.id}`)).catch(() => Alert.alert('Gagal', 'Data tidak terhapus.')),
      },
    ]);

  const ubah = (p: Pasar) => router.push({ pathname: '/formeditlocation', params: { id: p.id } });

  if (loading) {
    return (
      <View style={[s.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color="#1f5f3a" />
      </View>
    );
  }

  // --- Bagian atas daftar: filter, ringkasan, urutan ---
  const kepala = (
    <View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
        {KOMODITAS.map((k) => (
          <TouchableOpacity key={k.key} onPress={() => setKom(k.key)} style={[s.chip, kom === k.key && s.chipOn]}>
            <Text style={[s.chipText, kom === k.key && s.chipTextOn]}>{k.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={s.ringkas}>
        {stat ? (
          <>
            <Text style={s.ringkasJudul}>
              Rata-rata {info.label.toLowerCase()} {rupiah(stat.rata)} per {info.satuan}
            </Text>
            <Text style={s.ringkasIsi}>
              Termurah {rupiah(stat.min)} di {termurah?.nama}. Termahal {rupiah(stat.max)}.
            </Text>
            <Text style={s.ringkasIsi}>
              Selisih tertinggi dan terendah {stat.selisihPersen}% dari {nilai.length} pasar.
            </Text>
          </>
        ) : (
          <Text style={s.ringkasIsi}>Belum ada harga {info.label.toLowerCase()}.</Text>
        )}
      </View>

      <View style={s.urutBaris}>
        <TouchableOpacity onPress={() => setUrut('murah')} style={[s.urutTombol, urut === 'murah' && s.urutOn]}>
          <Text style={[s.urutText, urut === 'murah' && s.urutTextOn]}>Termurah</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={urutkanTerdekat} style={[s.urutTombol, urut === 'dekat' && s.urutOn]}>
          <Text style={[s.urutText, urut === 'dekat' && s.urutTextOn]}>Terdekat dari saya</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={s.container}>
      <FlatList
        data={daftar}
        keyExtractor={(p) => p.id}
        ListHeaderComponent={kepala}
        contentContainerStyle={{ paddingBottom: 30 }}
        ListEmptyComponent={<Text style={s.kosong}>Belum ada data pasar. Tambah data lewat tab Tambah Data.</Text>}
        renderItem={({ item }) => {
          const kelas = kelasHarga(item.harga[kom], batas);
          return (
            <View style={[s.kartu, { borderLeftColor: WARNA[kelas] }]}>
              <Text style={s.nama}>{item.nama}</Text>
              <Text style={s.sub}>{item.kecamatan}</Text>
              {item.jarak != null && <Text style={s.sub}>{item.jarak.toFixed(1)} km dari lokasi saya</Text>}
              <Text style={s.harga}>
                {rupiah(item.harga[kom])}
                <Text style={s.satuan}> per {info.satuan}</Text>
              </Text>
              <Text style={s.sub}>
                {KOMODITAS.filter((k) => k.key !== kom)
                  .map((k) => `${k.label} ${rupiah(item.harga[k.key])}`)
                  .join(', ')}
              </Text>
              <Text style={s.tanggal}>Data per {item.tanggalData}</Text>
              <View style={s.aksi}>
                <TouchableOpacity onPress={() => hapus(item)} style={s.ikon}>
                  <FontAwesome6 name="trash" size={22} iconStyle="solid" color="#c62828" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => ubah(item)} style={s.ikon}>
                  <FontAwesome6 name="pencil" size={22} iconStyle="solid" color="#e0a100" />
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f3', paddingTop: 22 },
  chips: { paddingHorizontal: 15, paddingVertical: 10, gap: 8 },
  chip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 18, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#c9d4cc' },
  chipOn: { backgroundColor: '#1f5f3a', borderColor: '#1f5f3a' },
  chipText: { color: '#17261d', fontWeight: '600' },
  chipTextOn: { color: '#ffffff' },
  ringkas: { marginHorizontal: 15, padding: 14, borderRadius: 8, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#c9d4cc' },
  ringkasJudul: { fontSize: 17, fontWeight: '700', color: '#17261d', marginBottom: 4 },
  ringkasIsi: { fontSize: 14, color: '#33443a', marginTop: 2 },
  urutBaris: { flexDirection: 'row', gap: 8, marginHorizontal: 15, marginVertical: 12 },
  urutTombol: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 6, borderWidth: 1, borderColor: '#1f5f3a' },
  urutOn: { backgroundColor: '#1f5f3a' },
  urutText: { color: '#1f5f3a', fontWeight: '600' },
  urutTextOn: { color: '#ffffff' },
  kartu: { backgroundColor: '#ffffff', marginHorizontal: 15, marginVertical: 5, padding: 14, borderRadius: 8, borderLeftWidth: 8 },
  nama: { fontSize: 18, fontWeight: '700', color: '#17261d' },
  sub: { fontSize: 13, color: '#4a5a50', marginTop: 2 },
  harga: { fontSize: 22, fontWeight: '700', color: '#17261d', marginTop: 8 },
  satuan: { fontSize: 13, fontWeight: '400', color: '#4a5a50' },
  tanggal: { fontSize: 12, color: '#6b7a70', marginTop: 6 },
  aksi: { flexDirection: 'row', justifyContent: 'flex-end', gap: 18 },
  ikon: { padding: 6 },
  kosong: { textAlign: 'center', marginTop: 40, color: '#4a5a50' },
});
