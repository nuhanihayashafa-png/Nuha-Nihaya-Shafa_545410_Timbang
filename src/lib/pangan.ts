// ===== Tipe data, konstanta, dan fungsi hitung Timbang =====

export type KomoditasKey = 'beras' | 'cabai' | 'minyak';

export const KOMODITAS: { key: KomoditasKey; label: string; satuan: string }[] = [
  { key: 'beras', label: 'Beras', satuan: 'kg' },
  { key: 'cabai', label: 'Cabai merah', satuan: 'kg' },
  { key: 'minyak', label: 'Minyak goreng', satuan: 'liter' },
];

export type Kelas = 'murah' | 'sedang' | 'mahal' | 'kosong';

// Warna kelas harga (dipakai sama di Leaflet dan Google Maps)
export const WARNA: Record<Kelas, string> = {
  murah: '#2e7d32',
  sedang: '#e0a100',
  mahal: '#c62828',
  kosong: '#9e9e9e',
};

export interface Titik {
  latitude: number;
  longitude: number;
}

// Satu pasar dengan harga beberapa komoditas
export interface Pasar {
  id: string;
  nama: string;
  kecamatan: string;
  coordinates: string; // "lintang,bujur"
  accuration: string;
  harga: Partial<Record<KomoditasKey, number>>;
  tanggalData: string; // TTTT-BB-HH
}

export const rupiah = (n?: number) =>
  n == null ? '-' : 'Rp ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const hariIni = () => {
  const d = new Date();
  const p = (x: number) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

// Ubah data mentah Firebase menjadi objek Pasar
export function parsePasar(id: string, d: any): Pasar {
  const harga: Pasar['harga'] = {};
  KOMODITAS.forEach(({ key }) => {
    const v = Number(d?.harga?.[key]);
    if (!isNaN(v) && v > 0) harga[key] = v;
  });
  return {
    id,
    nama: d?.nama ?? '',
    kecamatan: d?.kecamatan ?? '',
    coordinates: d?.coordinates ?? '',
    accuration: d?.accuration ?? '',
    harga,
    tanggalData: d?.tanggalData ?? '',
  };
}

export function parseKoordinat(s: string): Titik | null {
  const [lat, lng] = String(s ?? '').split(',').map((v) => parseFloat(v));
  if (isNaN(lat) || isNaN(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return { latitude: lat, longitude: lng };
}

// Jarak dua titik (rumus haversine), satuan km
export function jarakKm(a: Titik, b: Titik) {
  const rad = (x: number) => (x * Math.PI) / 180;
  const dLat = rad(b.latitude - a.latitude);
  const dLng = rad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

// Batas kelas kuantil (tiga kelas berisi jumlah pasar yang hampir sama)
export function hitungBatas(nilai: number[]): [number, number] | null {
  if (nilai.length < 3) return null;
  const s = [...nilai].sort((x, y) => x - y);
  if (s[0] === s[s.length - 1]) return null;
  return [s[Math.floor(s.length / 3)], s[Math.floor((2 * s.length) / 3)]];
}

export function kelasHarga(v: number | undefined, batas: [number, number] | null): Kelas {
  if (v == null) return 'kosong';
  if (!batas) return 'sedang';
  if (v < batas[0]) return 'murah';
  if (v < batas[1]) return 'sedang';
  return 'mahal';
}

export function statistik(nilai: number[]) {
  if (!nilai.length) return null;
  const min = Math.min(...nilai);
  const max = Math.max(...nilai);
  const rata = Math.round(nilai.reduce((a, b) => a + b, 0) / nilai.length);
  return { min, max, rata, selisihPersen: Math.round(((max - min) / min) * 100) };
}