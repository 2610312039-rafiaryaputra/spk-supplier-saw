// =====================================================
// ROUTES SUPPLIER - CRUD lengkap (Create, Read, Update, Delete)
// =====================================================
const express = require('express');
const router = express.Router();
const { Supplier, Kriteria, Penilaian } = require('../models');

// Ambil nilai kriteria dari form (input bernama nilai_<idKriteria>)
// Mengembalikan null jika ada nilai kosong / <= 0 (nilai 0 membuat rumus cost error)
function ambilNilaiForm(body, kriteria) {
  const nilai = {};
  for (const k of kriteria) {
    const angka = parseFloat(body['nilai_' + k.id]);
    if (isNaN(angka) || angka <= 0) return null;
    nilai[k.id] = angka;
  }
  return nilai;
}

// Simpan nilai satu supplier untuk semua kriteria
async function simpanNilai(supplierId, nilai) {
  for (const kriteriaId in nilai) {
    await Penilaian.create({ supplierId, kriteriaId, nilai: nilai[kriteriaId] });
  }
}

// READ - daftar supplier
router.get('/', async (req, res) => {
  const kriteria = await Kriteria.findAll({ order: [['kode', 'ASC']] });
  const suppliers = await Supplier.findAll({ include: Penilaian, order: [['nama', 'ASC']] });
  res.render('supplier/index', { title: 'Data Supplier', suppliers, kriteria });
});

// Form tambah
router.get('/tambah', async (req, res) => {
  const kriteria = await Kriteria.findAll({ order: [['kode', 'ASC']] });
  res.render('supplier/form', { title: 'Tambah Supplier', supplier: null, nilai: {}, kriteria, error: null });
});

// CREATE
router.post('/tambah', async (req, res) => {
  const kriteria = await Kriteria.findAll({ order: [['kode', 'ASC']] });
  const { nama, alamat, kontak } = req.body;
  const nilai = ambilNilaiForm(req.body, kriteria);

  if (!nama || !nilai) {
    return res.render('supplier/form', {
      title: 'Tambah Supplier', supplier: req.body, nilai: {}, kriteria,
      error: 'Nama wajib diisi dan semua nilai kriteria harus angka lebih dari 0.'
    });
  }

  const supplier = await Supplier.create({ nama, alamat, kontak });
  await simpanNilai(supplier.id, nilai);
  res.redirect('/supplier');
});

// Form edit
router.get('/:id/edit', async (req, res) => {
  const kriteria = await Kriteria.findAll({ order: [['kode', 'ASC']] });
  const supplier = await Supplier.findByPk(req.params.id, { include: Penilaian });
  if (!supplier) return res.redirect('/supplier');

  const nilai = {};
  supplier.Penilaians.forEach(p => { nilai[p.kriteriaId] = p.nilai; });
  res.render('supplier/form', { title: 'Edit Supplier', supplier, nilai, kriteria, error: null });
});

// UPDATE
router.post('/:id/edit', async (req, res) => {
  const id = req.params.id;
  const kriteria = await Kriteria.findAll({ order: [['kode', 'ASC']] });
  const { nama, alamat, kontak } = req.body;
  const nilai = ambilNilaiForm(req.body, kriteria);

  if (!nama || !nilai) {
    return res.render('supplier/form', {
      title: 'Edit Supplier', supplier: { id, ...req.body }, nilai: {}, kriteria,
      error: 'Nama wajib diisi dan semua nilai kriteria harus angka lebih dari 0.'
    });
  }

  await Supplier.update({ nama, alamat, kontak }, { where: { id } });
  await Penilaian.destroy({ where: { supplierId: id } }); // hapus nilai lama
  await simpanNilai(id, nilai);                            // simpan nilai baru
  res.redirect('/supplier');
});

// DELETE
router.post('/:id/hapus', async (req, res) => {
  await Penilaian.destroy({ where: { supplierId: req.params.id } });
  await Supplier.destroy({ where: { id: req.params.id } });
  res.redirect('/supplier');
});

module.exports = router;
