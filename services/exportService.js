// =====================================================
// exportService: simpan & baca hasil SAW sebagai file JSON (fs.promises)
// =====================================================
const fs = require('fs/promises');
const path = require('path');

const FOLDER_EXPORT = path.join(__dirname, '..', 'exports');
const FILE_HASIL = path.join(FOLDER_EXPORT, 'hasil-saw.json');

// Menyimpan hasil ranking ke exports/hasil-saw.json
async function simpanHasil(data) {
  await fs.mkdir(FOLDER_EXPORT, { recursive: true }); // buat folder jika belum ada
  const isi = { tanggal: new Date().toLocaleString('id-ID'), ...data };
  await fs.writeFile(FILE_HASIL, JSON.stringify(isi, null, 2), 'utf-8');
  return FILE_HASIL;
}

// Mengecek apakah file hasil sudah ada (untuk download)
async function fileHasilAda() {
  try {
    await fs.access(FILE_HASIL);
    return true;
  } catch {
    return false;
  }
}

module.exports = { simpanHasil, fileHasilAda, FILE_HASIL };
