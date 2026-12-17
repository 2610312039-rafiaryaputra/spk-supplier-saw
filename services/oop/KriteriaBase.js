// =====================================================
// KriteriaBase (PARENT CLASS)
// =====================================================
// Class induk untuk semua kriteria. Class anak (KriteriaBenefit & KriteriaCost)
// mewarisi properti di sini dan menimpa (override) method normalisasi().

class KriteriaBase {
  constructor({ id, kode, nama, bobot, jenis }) {
    this.id = id;       // id di database
    this.kode = kode;   // contoh: "C1"
    this.nama = nama;   // contoh: "Harga"
    this.bobot = bobot; // contoh: 0.30
    this.jenis = jenis; // "benefit" atau "cost"
  }

  // nilaiEkstrem = nilai maksimum (benefit) atau minimum (cost) pada kolom kriteria
  normalisasi(nilai, nilaiEkstrem) {
    throw new Error('normalisasi() wajib di-override oleh class anak');
  }
}

module.exports = KriteriaBase;
