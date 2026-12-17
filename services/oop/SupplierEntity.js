// =====================================================
// SupplierEntity: data satu supplier + nilai per kriteria
// =====================================================
class SupplierEntity {
  constructor(id, nama) {
    this.id = id;
    this.nama = nama;
    this.nilai = {}; // map: { idKriteria: nilai }
  }

  setNilai(kriteriaId, nilai) {
    this.nilai[kriteriaId] = nilai;
  }

  getNilai(kriteriaId) {
    return this.nilai[kriteriaId];
  }
}

module.exports = SupplierEntity;
