// =====================================================
// SAWCalculator: algoritma Simple Additive Weighting
// =====================================================
// Langkah:
//   1. Cari nilai ekstrem tiap kriteria (max untuk benefit, min untuk cost)
//   2. Normalisasi:  r = kriteria.normalisasi(nilai, ekstrem)   <- polymorphism
//   3. Pembobotan:   w x r
//   4. Skor akhir:   V = Σ (w x r), lalu urutkan dari terbesar

class SAWCalculator {
  // suppliers : array SupplierEntity
  // kriteria  : array KriteriaBenefit / KriteriaCost
  constructor(suppliers, kriteria) {
    this.suppliers = suppliers;
    this.kriteria = kriteria;
  }

  // Langkah 1: nilai ekstrem per kriteria -> { idKriteria: angka }
  hitungNilaiEkstrem() {
    const ekstrem = {};
    for (const k of this.kriteria) {
      const kolom = this.suppliers.map(s => s.getNilai(k.id));
      ekstrem[k.id] = k.jenis === 'benefit' ? Math.max(...kolom) : Math.min(...kolom);
    }
    return ekstrem;
  }

  // Langkah 2-4: hitung r, w x r, skor V, lalu ranking
  hitung() {
    const ekstrem = this.hitungNilaiEkstrem();

    const hasil = this.suppliers.map(supplier => {
      let skor = 0;
      const detail = this.kriteria.map(k => {
        const nilai = supplier.getNilai(k.id);
        const r = k.normalisasi(nilai, ekstrem[k.id]); // POLYMORPHISM
        const terbobot = k.bobot * r;
        skor += terbobot;
        return { kode: k.kode, nama: k.nama, nilai, r, terbobot };
      });
      return { id: supplier.id, nama: supplier.nama, skor, detail };
    });

    // Urutkan skor terbesar -> terkecil, lalu beri nomor ranking
    hasil.sort((a, b) => b.skor - a.skor);
    hasil.forEach((item, i) => { item.ranking = i + 1; });
    return hasil;
  }
}

module.exports = SAWCalculator;
