import FormPasar, { FormPasarData } from '@/components/form-pasar';
import { push, ref } from 'firebase/database';
import { useState } from 'react';
import { Alert } from 'react-native';
import { db } from '../../firebase';

export default function FormInputLocation() {
  // Kunci dinaikkan setelah simpan supaya form kembali kosong
  const [kunci, setKunci] = useState(0);

  const simpan = async (data: FormPasarData) => {
    await push(ref(db, 'pasar/'), { ...data, createdAt: new Date().toISOString() });
    Alert.alert('Data tersimpan', `Harga di ${data.nama} sudah masuk ke peta.`);
    setKunci((k) => k + 1);
  };

  return <FormPasar key={kunci} labelSimpan="Simpan data" onSimpan={simpan} />;
}
