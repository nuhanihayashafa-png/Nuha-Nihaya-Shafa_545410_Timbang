import * as Location from 'expo-location';

// Ambil posisi perangkat. Melempar Error berisi pesan yang siap ditampilkan.
export async function ambilPosisi() {
  const aktif = await Location.hasServicesEnabledAsync();
  if (!aktif) throw new Error('Aktifkan layanan lokasi terlebih dahulu.');

  const izin = await Location.requestForegroundPermissionsAsync();
  if (izin.status !== 'granted') throw new Error('Aplikasi memerlukan izin akses lokasi.');

  let pos: Location.LocationObject | null = null;
  try {
    pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
  } catch {
    pos = await Location.getLastKnownPositionAsync({});
  }
  if (!pos) throw new Error('Lokasi tidak ditemukan. Atur lokasi emulator lalu coba lagi.');

  return {
    latitude: pos.coords.latitude,
    longitude: pos.coords.longitude,
    accuracy: pos.coords.accuracy,
  };
}
