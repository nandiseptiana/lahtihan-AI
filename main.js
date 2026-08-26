// main.js
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js';
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
  updateDoc,
  query,
  orderBy,
} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';

// Konfigurasi Firebase (sama dengan referensi, bisa diganti dengan project Anda)
const firebaseConfig = {
  apiKey: 'AIzaSyDFYmmVvk-jLZIeAdYKiTwVw2jqd4VINFA',
  authDomain: 'insan-cemerlang.firebaseapp.com',
  projectId: 'insan-cemerlang',
  storageBucket: 'insan-cemerlang.appspot.com',
  messagingSenderId: '579109661574',
  appId: '1:579109661574:web:4a7cd4060f70eded945a07',
};

// Inisialisasi Firebase dan Firestore
const aplikasi = initializeApp(firebaseConfig);
const basisdata = getFirestore(aplikasi);

// ------------------ FUNGSI CRUD UNTUK JADWAL PELAJARAN ------------------

/**
 * Mengambil semua data jadwal dari koleksi "jadwal", diurutkan berdasarkan nama pelajaran.
 * @returns {Promise<Array>} Array objek jadwal { id, namaPelajaran, hari, jam }
 */
export async function ambilDaftarJadwal() {
  const refDokumen = collection(basisdata, 'jadwal');
  const kueri = query(refDokumen, orderBy('namaPelajaran'));
  const cuplikanKueri = await getDocs(kueri);

  let hasilKueri = [];
  cuplikanKueri.forEach((dokumen) => {
    hasilKueri.push({
      id: dokumen.id,
      namaPelajaran: dokumen.data().namaPelajaran,
      hari: dokumen.data().hari,
      jam: dokumen.data().jam,
    });
  });

  return hasilKueri;
}

/**
 * Menambahkan jadwal pelajaran baru ke Firestore.
 * @param {string} namaPelajaran
 * @param {string} hari
 * @param {string} jam
 * @returns {Promise<void>}
 */
export async function tambahJadwal(namaPelajaran, hari, jam) {
  try {
    await addDoc(collection(basisdata, 'jadwal'), {
      namaPelajaran: namaPelajaran,
      hari: hari,
      jam: jam,
    });
    console.log('Berhasil menambah jadwal pelajaran');
  } catch (error) {
    console.error('Gagal menambah jadwal pelajaran:', error);
  }
}

/**
 * Menghapus jadwal berdasarkan ID.
 * @param {string} id
 * @returns {Promise<void>}
 */
export async function hapusJadwal(id) {
  await deleteDoc(doc(basisdata, 'jadwal', id));
}

/**
 * Mengambil satu data jadwal berdasarkan ID.
 * @param {string} id
 * @returns {Promise<Object>} Data jadwal { namaPelajaran, hari, jam }
 */
export async function ambilJadwal(id) {
  const refDokumen = doc(basisdata, 'jadwal', id);
  const snapshotDokumen = await getDoc(refDokumen);
  return snapshotDokumen.data();
}

/**
 * Memperbarui data jadwal berdasarkan ID.
 * @param {string} id
 * @param {string} namaPelajaran
 * @param {string} hari
 * @param {string} jam
 * @returns {Promise<void>}
 */
export async function ubahJadwal(id, namaPelajaran, hari, jam) {
  await updateDoc(doc(basisdata, 'jadwal', id), {
    namaPelajaran: namaPelajaran,
    hari: hari,
    jam: jam,
  });
}