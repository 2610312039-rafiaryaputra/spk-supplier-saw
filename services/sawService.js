// =====================================================
// sawService: ambil data dari database -> ubah jadi object OOP -> hitung SAW
// =====================================================
const { Supplier, Kriteria, Penilaian } = require('../models');
const KriteriaBenefit = require('./oop/KriteriaBenefit');
const KriteriaCost = require('./oop/KriteriaCost');
const SupplierEntity = require('./oop/SupplierEntity');
const SAWCalculator = require('./oop/SAWCalculator');

async function hitungRanking() {
  // 1. Query database (async)
  const dataKriteria = await Kriteria.findAll({ order: [['kode', 'ASC']] });
  const dataSupplier = await Supplier.findAll({ include: Penilaian });

  // 2. Kriteria dari database -> object KriteriaBenefit / KriteriaCost
  const kriteria = dataKriteria.map(k =>
    k.jenis === 'benefit' ? new KriteriaBenefit(k) : new KriteriaCost(k)
  );

  // 3. Supplier dari database -> object SupplierEntity
  const suppliers = dataSupplier.map(s => {
    const entity = new SupplierEntity(s.id, s.nama);
    s.Penilaians.forEach(p => entity.setNilai(p.kriteriaId, p.nilai));
    return entity;
  });

  if (suppliers.length === 0) return { kriteria, hasil: [] };

  // 4. Hitung dengan SAW
  const calculator = new SAWCalculator(suppliers, kriteria);
  return { kriteria, hasil: calculator.hitung() };
}

module.exports = { hitungRanking };
