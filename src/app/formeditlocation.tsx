import FormPasar, { FormPasarData } from '@/components/form-pasar';
import { parsePasar } from '@/lib/pangan';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { get, ref, update } from 'firebase/database';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, View } from 'react-native';
import { db } from '../firebase';

export default function FormEditLocation() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [awal, setAwal] = useState<FormPasarData | null>(null);

  // Muat data terbaru berdasarkan id
  useEffect(() => {
    get(ref(db, `pasar/${id}`))
      .then((snap) => {
        if (snap.exists()) {
          setAwal(parsePasar(String(id), snap.val()));
        } else {
          Alert.alert('Data tidak ditemukan', 'Data ini mungkin sudah dihapus.');
          router.back();
        }
      })
      .catch(() => {
        Alert.alert('Gagal memuat data', 'Periksa koneksi Firebase.');
        router.back();
      });
  }, [id]);

  const simpan = async (data: FormPasarData) => {
    await update(ref(db, `pasar/${id}`), data);
    Alert.alert('Berhasil', 'Data harga diperbarui.', [{ text: 'OK', onPress: () => router.back() }]);
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Edit Data Pasar' }} />
      {awal ? (
        <FormPasar awal={awal} labelSimpan="Perbarui data" onSimpan={simpan} />
      ) : (
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <ActivityIndicator size="large" color="#1f5f3a" />
        </View>
      )}
    </>
  );
}
