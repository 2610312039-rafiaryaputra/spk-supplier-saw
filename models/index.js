// =====================================================
// RELASI MODEL + INISIALISASI DATABASE + SEEDER
// =====================================================
const sequelize = require('../config/database');
const Supplier = require('./Supplier');
const Kriteria = require('./Kriteria');
const Penilaian = require('./Penilaian');

// ---------- Relasi ----------
// One-to-many: 1 Supplier punya banyak Penilaian, 1 Kriteria punya banyak Penilaian
Supplier.hasMany(Penilaian, { foreignKey: 'supplierId', onDelete: 'CASCADE' });
Penilaian.belongsTo(Supplier, { foreignKey: 'supplierId' });
Kriteria.hasMany(Penilaian, { foreignKey: 'kriteriaId', onDelete: 'CASCADE' });
Penilaian.belongsTo(Kriteria, { foreignKey: 'kriteriaId' });

// Many-to-many: Supplier <-> Kriteria melalui tabel Penilaian
Supplier.belongsToMany(Kriteria, { through: Penilaian, foreignKey: 'supplierId', otherKey: 'kriteriaId' });
Kriteria.belongsToMany(Supplier, { through: Penilaian, foreignKey: 'kriteriaId', otherKey: 'supplierId' });

// ---------- Seeder: data awal jika tabel masih kosong ----------
async function seedData() {
  const jumlahKriteria = await Kriteria.count();
  if (jumlahKriteria > 0) return; // sudah ada data, tidak perlu seed

  const kriteria = await Kriteria.bulkCreate([
    { kode: 'C1', nama: 'Harga',       bobot: 0.30, jenis: 'cost',    satuan: 'Rp/unit' },
    { kode: 'C2', nama: 'Kualitas',    bobot: 0.30, jenis: 'benefit', satuan: '1-100' },
    { kode: 'C3', nama: 'Waktu Kirim', bobot: 0.20, jenis: 'cost',    satuan: 'hari' },
    { kode: 'C4', nama: 'Layanan',     bobot: 0.20, jenis: 'benefit', satuan: '1-100' }
  ]);

  // nilai berurutan sesuai kriteria: [C1, C2, C3, C4]
  const dataSupplier = [
    { nama: 'PT Global Niaga',  alamat: 'Jakarta',  kontak: '021-5550101', nilai: [52000, 85, 3, 80] },
    { nama: 'PT Artha Mandiri', alamat: 'Surabaya', kontak: '031-5550202', nilai: [48000, 78, 5, 75] },
    { nama: 'CV Sinar Abadi',   alamat: 'Bandung',  kontak: '022-5550303', nilai: [55000, 92, 2, 88] }
  ];

  for (const data of dataSupplier) {
    const supplier = await Supplier.create(data);
    for (let i = 0; i < kriteria.length; i++) {
      await Penilaian.create({ supplierId: supplier.id, kriteriaId: kriteria[i].id, nilai: data.nilai[i] });
    }
  }
  console.log('Seeder: 4 kriteria dan 3 supplier contoh dibuat.');
}

// Dipanggil di app.js sebelum server dijalankan
async function initDatabase() {
  await sequelize.sync(); // buat tabel jika belum ada
  await seedData();
}

module.exports = { sequelize, Supplier, Kriteria, Penilaian, initDatabase };
