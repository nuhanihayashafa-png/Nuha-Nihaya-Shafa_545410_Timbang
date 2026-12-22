# Timbang

Peta harga beras, cabai merah, dan minyak goreng di pasar tradisional Daerah Istimewa Yogyakarta.

## 1. Nama produk

Timbang, aplikasi perangkat bergerak berbasis geospasial.

## 2. Deskripsi produk

Harga pangan berbeda dari satu pasar ke pasar lain, tetapi warga sulit membandingkannya. Timbang menampilkan harga tiga komoditas di setiap pasar pada satu peta. Pasar diberi warna hijau (murah), kuning (sedang), atau merah (mahal) menurut kelas kuantil dari seluruh data. Pengguna dapat:

- memilih komoditas, lalu melihat warna penanda berubah;
- melihat harga rata-rata, pasar termurah, dan selisih tertinggi dengan terendah;
- mengurutkan pasar dari yang termurah atau yang terdekat dari lokasi pengguna;
- menambah, mengubah, dan menghapus data pasar langsung dari aplikasi.

Data tersimpan di Firebase dan peta ikut berubah saat data berubah.

## 3. Komponen pembangun

| Komponen | Fungsi |
|---|---|
| React Native dan Expo Router | kerangka aplikasi dan navigasi tab |
| Firebase *Realtime Database* | penyimpanan data pasar (node `pasar`) |
| `expo-location` | mengambil koordinat dan menghitung pasar terdekat |
| Leaflet di `react-native-webview` | peta interaktif (`assets/html/map.html`) |
| `react-native-maps` | peta Google Maps dengan penanda berwarna |
| `SectionList` dan `FlatList` | daftar pasar dengan filter dan urutan |
| Rumus *haversine* | jarak pengguna ke pasar |
| Kelas kuantil | pembagian tiga kelas harga |
| FontAwesome 6 | ikon tombol |

Struktur berkas utama:

```
src/app/(tabs)/index.tsx    beranda
src/lib/pangan.ts          tipe data, klasifikasi, jarak, statistik
src/lib/use-pasar.ts       pembacaan data Firebase
src/lib/gps.ts             pengambilan posisi
src/components/form-pasar.tsx   form input dan edit
src/app/(tabs)/lokasi.tsx  daftar, filter, ringkasan, hapus
src/app/(tabs)/gmap.tsx    peta Google Maps
src/app/formeditlocation.tsx    layar edit
assets/html/map.html       peta Leaflet
```

Struktur data (`pasar/{id}`):

```json
{
  "nama": "...", "kecamatan": "...", "coordinates": "lintang,bujur",
  "accuration": "5.0 m", "tanggalData": "TTTT-BB-HH",
  "harga": { "beras": 0, "cabai": 0, "minyak": 0 }
}
```

## 4. Sumber data

Isi bagian ini sesuai data yang benar-benar dikumpulkan.

- Metode: survei langsung ke pasar, koordinat diambil dengan GPS ponsel.
- Tanggal survei: [isi]
- Jumlah pasar: [isi]
- Jenis barang: [isi, contoh: beras medium, cabai merah keriting, minyak goreng curah atau kemasan]
- Pembanding (bila ada): [isi, contoh: data harga pangan resmi pada tanggal yang sama]
- Keterbatasan: harga berubah tiap hari, sehingga data hanya berlaku pada tanggal pengambilan.

## 5. Tangkapan layar komponen penting

| Komponen | Gambar |
|---|---|
| Peta Leaflet dengan filter dan legenda | [isi] |
| Peta Google Maps | [isi] |
| Daftar pasar dan ringkasan harga | [isi] |
| Form input dengan tombol lokasi | [isi] |
| Form edit | [isi] |
| Data di Firebase | [isi] |

## Cara menjalankan

```bash
npm install
npx expo start
```

Tidak ada paket baru dibanding proyek Acara 11 dan 12. Pastikan berkas `src/firebase.ts` berisi konfigurasi Firebase sendiri.
