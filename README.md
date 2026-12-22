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
Data yang dipakai saat ini adalah data ilustrasi untuk menguji aplikasi, bukan hasil survei.

Tanggal dibuat: 22 Desember 2026
Jumlah pasar: 3 (Beringharjo, Kranggan, Giwangan), ditandai "(contoh)"
Komoditas: beras (per kg), cabai merah (per kg), minyak goreng (per liter)
Harga: angka contoh, tidak mewakili harga pasar sebenarnya
Koordinat: perkiraan lokasi pasar

## 5. Tangkapan layar komponen penting

| Komponen | Gambar |
|---|---|
| Home | <img width="371" height="821" alt="image" src="https://github.com/user-attachments/assets/a50ea35c-c21e-4b49-9543-18200dc75701" />|
| Peta Leaflet dengan filter dan legenda |<img width="375" height="815" alt="image" src="https://github.com/user-attachments/assets/9ce28dec-e342-47ac-a501-0aca2b160c2b" />|
| Peta Google Maps |<img width="380" height="825" alt="image" src="https://github.com/user-attachments/assets/1d43af9f-22e4-48be-b414-7707ff7d20e6" />|
| Daftar pasar dan ringkasan harga |<img width="375" height="816" alt="image" src="https://github.com/user-attachments/assets/bdeb2fd5-0c32-4a94-b513-abe78e2cfdab" />
<img width="371" height="817" alt="image" src="https://github.com/user-attachments/assets/6312ce75-e053-4be0-8469-80f2d6e15827" /> <img width="375" height="816" alt="image" src="https://github.com/user-attachments/assets/2d374621-23d3-48a8-a4ee-05f23d161b2c" /> <img width="375" height="818" alt="image" src="https://github.com/user-attachments/assets/4d9ff9a9-974a-4acd-8981-cf2b0adcf62b" />|
| Form input dengan tombol lokasi |<img width="370" height="817" alt="image" src="https://github.com/user-attachments/assets/2adee0cc-ce39-437a-85a6-5e0b6609cc8f" /> <img width="370" height="811" alt="image" src="https://github.com/user-attachments/assets/73ba65c5-25a5-4e49-b594-ffc2568b1956" />|
| Form edit |<img width="367" height="816" alt="image" src="https://github.com/user-attachments/assets/8489de8e-b070-4768-a2cb-1beefd70dfd1" /> <img width="370" height="778" alt="image" src="https://github.com/user-attachments/assets/a875b443-1789-4e5d-a24d-71f8c9b8ebb4" />|
| Data di Firebase |<img width="1496" height="832" alt="image" src="https://github.com/user-attachments/assets/84756396-2fee-420d-9770-6081e5c4e70e" />|

## Cara menjalankan

```bash
npm install
npx expo start
```
