import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ambilPosisi } from '@/lib/gps';
import { KOMODITAS, KomoditasKey, Pasar, hariIni, parseKoordinat } from '@/lib/pangan';

export type FormPasarData = Omit<Pasar, 'id'>;

interface Props {
  awal?: Partial<FormPasarData>;
  labelSimpan: string;
  onSimpan: (data: FormPasarData) => Promise<void>;
}

export default function FormPasar({ awal, labelSimpan, onSimpan }: Props) {
  const [nama, setNama] = useState(awal?.nama ?? '');
  const [kecamatan, setKecamatan] = useState(awal?.kecamatan ?? '');
  const [koordinat, setKoordinat] = useState(awal?.coordinates ?? '');
  const [akurasi, setAkurasi] = useState(awal?.accuration ?? '');
  const [tanggal, setTanggal] = useState(awal?.tanggalData ?? hariIni());
  const [harga, setHarga] = useState<Record<KomoditasKey, string>>({
    beras: String(awal?.harga?.beras ?? ''),
    cabai: String(awal?.harga?.cabai ?? ''),
    minyak: String(awal?.harga?.minyak ?? ''),
  });
  const [gps, setGps] = useState(false);
  const [saving, setSaving] = useState(false);

  // Ambil koordinat dari GPS
  const ambilGps = async () => {
    try {
      setGps(true);
      const p = await ambilPosisi();
      setKoordinat(`${p.latitude},${p.longitude}`);
      setAkurasi(p.accuracy != null ? `${p.accuracy.toFixed(1)} m` : '-');
    } catch (e: any) {
      Alert.alert('Lokasi belum didapat', e.message);
    } finally {
      setGps(false);
    }
  };

  // Periksa isian, lalu kirim ke layar induk
  const simpan = async () => {
    if (!nama.trim()) return Alert.alert('Nama pasar kosong', 'Isi nama pasar.');
    if (!parseKoordinat(koordinat))
      return Alert.alert('Koordinat belum valid', 'Ambil lewat GPS atau tulis dengan format lintang,bujur.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal.trim()))
      return Alert.alert('Tanggal belum valid', 'Pakai format TTTT-BB-HH, contoh 2026-12-02.');

    const hasil: FormPasarData['harga'] = {};
    KOMODITAS.forEach(({ key }) => {
      const v = parseInt(harga[key], 10);
      if (v > 0) hasil[key] = v;
    });
    if (!Object.keys(hasil).length)
      return Alert.alert('Harga kosong', 'Isi minimal satu harga komoditas.');

    try {
      setSaving(true);
      await onSimpan({
        nama: nama.trim(),
        kecamatan: kecamatan.trim(),
        coordinates: koordinat.trim(),
        accuration: akurasi.trim(),
        harga: hasil,
        tanggalData: tanggal.trim(),
      });
    } catch (e: any) {
      Alert.alert('Gagal menyimpan', e.message || 'Periksa koneksi Firebase.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">
        <Text style={s.label}>Nama pasar</Text>
        <TextInput style={s.input} placeholder="Contoh: Pasar Beringharjo" value={nama} onChangeText={setNama} />

        <Text style={s.label}>Kecamatan atau kabupaten</Text>
        <TextInput style={s.input} placeholder="Contoh: Gondomanan, Kota Yogyakarta" value={kecamatan} onChangeText={setKecamatan} />

        <Text style={s.label}>Koordinat</Text>
        <TextInput style={s.input} placeholder="lintang,bujur" value={koordinat} onChangeText={setKoordinat} />
        <View style={s.tombol}>
          {gps ? <ActivityIndicator size="large" color="#1f5f3a" /> : <Button title="Ambil lokasi saya" color="#1f5f3a" onPress={ambilGps} />}
        </View>
        {akurasi ? <Text style={s.catatan}>Akurasi GPS: {akurasi}</Text> : null}

        {KOMODITAS.map((k) => (
          <View key={k.key}>
            <Text style={s.label}>{k.label} (Rp per {k.satuan})</Text>
            <TextInput
              style={s.input}
              placeholder="Kosongkan bila tidak dijual"
              keyboardType="numeric"
              value={harga[k.key]}
              onChangeText={(t) => setHarga((h) => ({ ...h, [k.key]: t.replace(/\D/g, '') }))}
            />
          </View>
        ))}

        <Text style={s.label}>Tanggal pengambilan data</Text>
        <TextInput style={s.input} placeholder="TTTT-BB-HH" value={tanggal} onChangeText={setTanggal} />

        <View style={s.tombol}>
          {saving ? <ActivityIndicator size="large" color="#1f5f3a" /> : <Button title={labelSimpan} color="#1f5f3a" onPress={simpan} />}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  scroll: { paddingBottom: 32 },
  label: { marginLeft: 12, marginTop: 12, fontSize: 16, fontWeight: '600', color: '#17261d' },
  input: { height: 44, margin: 12, borderWidth: 1, padding: 10, borderRadius: 6, borderColor: '#777777', color: '#17261d' },
  catatan: { marginLeft: 12, color: '#4a5a50' },
  tombol: { margin: 12 },
});
