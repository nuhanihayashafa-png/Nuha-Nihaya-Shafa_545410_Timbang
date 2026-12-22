import { get, onValue, ref } from 'firebase/database';
import { useEffect, useState } from 'react';
import { db } from '../firebase';
import { Pasar, parsePasar } from './pangan';

// Baca node "pasar" secara langsung (otomatis ikut berubah saat data berubah)
export function usePasar() {
  const [data, setData] = useState<Pasar[]>([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    console.log('1. usePasar dijalankan');
    fetch('https://panganpeta-default-rtdb.asia-southeast1.firebasedatabase.app/pasar.json')
      .then(async (response) => {
        console.log('TES FETCH STATUS:', response.status);
        console.log('TES FETCH DATA:', await response.text());
      })
      .catch((error) => {
        console.error('TES FETCH GAGAL:', error);
      });
    get(ref(db, 'pasar/'))
      .then((snapshot) => {
        console.log('TES GET BERHASIL:', snapshot.val());
      })
      .catch((error) => {
        console.error('TES GET GAGAL:', error);
      });
    const unsubscribe = onValue(
      ref(db, 'pasar/'),
      (snapshot) => {
        console.log('2. Firebase berhasil merespons');
        console.log('Isi snapshot:', snapshot.val());

        const val = snapshot.val();

        setData(
          val
            ? Object.keys(val).map((k) => parsePasar(k, val[k]))
            : []
        );

        setLoading(false);
      },
      (error) => {
        console.error('Firebase Error:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);


  return { data, loading };
}
