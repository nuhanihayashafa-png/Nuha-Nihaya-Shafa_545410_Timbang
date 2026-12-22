import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';
import { WARNA, rupiah, statistik } from '@/lib/pangan';
import { usePasar } from '@/lib/use-pasar';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const buka = (rute: string) => router.push(rute as never);

const MENU = [
  { ikon: 'map-location-dot', judul: 'Peta harga', isi: 'Lihat penanda berwarna menurut kelas harga', rute: '/mapwebview', warna: '#1f5f3a' },
  { ikon: 'list', judul: 'Daftar pasar', isi: 'Bandingkan harga, urut termurah atau terdekat', rute: '/lokasi', warna: '#e0a100' },
  { ikon: 'circle-plus', judul: 'Tambah data', isi: 'Catat harga hasil survei dengan GPS', rute: '/forminputlocation', warna: '#c62828' },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { data } = usePasar();

  // Ringkasan beras dari data Firebase
  const beras = data.map((p) => p.harga.beras).filter((v): v is number => v != null);
  const stat = statistik(beras);

  return (
    <ScrollView style={s.container} contentContainerStyle={{ paddingBottom: 32 }}>
      {/* ===== Hero ===== */}
      <View style={[s.hero, { paddingTop: insets.top + 28 }]}>
        <View style={[s.bulat, { right: -34, top: insets.top + 6, width: 150, height: 150, backgroundColor: WARNA.mahal }]} />
        <View style={[s.bulat, { right: 62, top: insets.top + 78, width: 96, height: 96, backgroundColor: WARNA.sedang }]} />
        <View style={[s.bulat, { right: 22, top: insets.top + 132, width: 58, height: 58, backgroundColor: '#4caf50' }]} />

        <Text style={s.label}>PETA HARGA PASAR DIY</Text>
        <Text style={s.judul}>Timbang</Text>
        <Text style={s.sub}>Bandingkan harga beras, cabai merah, dan minyak goreng sebelum berangkat ke pasar.</Text>

        <View style={s.legenda}>
          {(['murah', 'sedang', 'mahal'] as const).map((k) => (
            <View key={k} style={s.pil}>
              <View style={[s.titik, { backgroundColor: WARNA[k] }]} />
              <Text style={s.pilTeks}>{k[0].toUpperCase() + k.slice(1)}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* ===== Ringkasan data langsung ===== */}
      <View style={s.ringkas}>
        <Kolom nilai={String(data.length)} label="Pasar tercatat" />
        <View style={s.garis} />
        <Kolom nilai={stat ? rupiah(stat.rata) : '-'} label="Rata-rata beras per kg" />
        <View style={s.garis} />
        <Kolom nilai={stat ? rupiah(stat.min) : '-'} label="Beras termurah per kg" />
      </View>

      {/* ===== Menu ===== */}
      <View style={s.menu}>
        {MENU.map((m) => (
          <TouchableOpacity key={m.rute} style={s.baris} activeOpacity={0.7} onPress={() => buka(m.rute)}>
            <View style={[s.ikon, { backgroundColor: m.warna }]}>
              <FontAwesome6 name={m.ikon as any} size={20} iconStyle="solid" color="#ffffff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.menuJudul}>{m.judul}</Text>
              <Text style={s.menuIsi}>{m.isi}</Text>
            </View>
            <FontAwesome6 name="chevron-right" size={14} iconStyle="solid" color="#9aa89f" />
          </TouchableOpacity>
        ))}
      </View>

      {/* ===== Identitas ===== */}
      <View style={s.identitas}>
        <Text style={s.idNama}>Nuha Nihaya Shafa</Text>
        <Text style={s.idDetail}>24/545410/SV/25677  |  PGPBL A</Text>
        <Text style={s.idDetail}>Sekolah Vokasi Universitas Gadjah Mada</Text>
      </View>
    </ScrollView>
  );
}

function Kolom({ nilai, label }: { nilai: string; label: string }) {
  return (
    <View style={s.kolom}>
      <Text style={s.kolomNilai} numberOfLines={1} adjustsFontSizeToFit>
        {nilai}
      </Text>
      <Text style={s.kolomLabel}>{label}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f3' },

  hero: {
    backgroundColor: '#1f5f3a',
    paddingHorizontal: 22,
    paddingBottom: 64,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    overflow: 'hidden',
  },
  bulat: { position: 'absolute', borderRadius: 100, opacity: 0.92, borderWidth: 3, borderColor: 'rgba(255,255,255,0.18)' },
  label: { color: '#bfe3c9', fontSize: 12, fontWeight: '700', letterSpacing: 2.2 },
  judul: { color: '#ffffff', fontSize: 52, fontWeight: '800', letterSpacing: -1, marginTop: 6 },
  sub: { color: '#e4f2e8', fontSize: 16, lineHeight: 23, marginTop: 8, maxWidth: 270 },
  legenda: { flexDirection: 'row', gap: 8, marginTop: 20 },
  pil: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.14)' },
  titik: { width: 9, height: 9, borderRadius: 5, marginRight: 6 },
  pilTeks: { color: '#ffffff', fontSize: 12, fontWeight: '600' },

  ringkas: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginHorizontal: 18,
    marginTop: -38,
    paddingVertical: 18,
    borderRadius: 16,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  kolom: { flex: 1, alignItems: 'center', paddingHorizontal: 8 },
  kolomNilai: { fontSize: 19, fontWeight: '800', color: '#17261d' },
  kolomLabel: { fontSize: 11, color: '#5a6b60', marginTop: 4, textAlign: 'center' },
  garis: { width: 1, height: 36, backgroundColor: '#dfe6e1' },

  menu: { marginHorizontal: 18, marginTop: 22, gap: 10 },
  baris: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', padding: 14, borderRadius: 14, gap: 14 },
  ikon: { width: 46, height: 46, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  menuJudul: { fontSize: 16, fontWeight: '700', color: '#17261d' },
  menuIsi: { fontSize: 12.5, color: '#5a6b60', marginTop: 2 },

  identitas: { marginHorizontal: 18, marginTop: 26, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#dfe6e1' },
  idNama: { fontSize: 14, fontWeight: '700', color: '#17261d' },
  idDetail: { fontSize: 12.5, color: '#5a6b60', marginTop: 2 },
});