// =====================================================
// ENTRY POINT APLIKASI
// Jalankan: npm start  ->  http://localhost:3000
// =====================================================
require('dotenv').config(); // membaca file .env (PORT, GROQ_API_KEY)

const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');
const { initDatabase, Supplier, Kriteria } = require('./models');
const { hitungRanking } = require('./services/sawService');

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- Pengaturan EJS + layout ----------
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout'); // semua halaman memakai views/layout.ejs

// ---------- Middleware ----------
app.use(express.urlencoded({ extended: true }));            // membaca data form
app.use(express.static(path.join(__dirname, 'public')));    // file CSS
app.use((req, res, next) => {                               // path aktif untuk navbar
  res.locals.currentPath = req.path;
  next();
});

// ---------- Halaman Beranda ----------
app.get('/', async (req, res) => {
  const jumlahSupplier = await Supplier.count();
  const kriteria = await Kriteria.findAll({ order: [['kode', 'ASC']] });
  const { hasil } = await hitungRanking();
  const juara = hasil[0] || null;
  res.render('home', { title: 'Beranda', jumlahSupplier, kriteria, juara });
});

// ---------- Routes ----------
app.use('/supplier', require('./routes/supplierRoutes'));
app.use('/kriteria', require('./routes/kriteriaRoutes'));
app.use('/hasil', require('./routes/hasilRoutes'));

// ---------- Penanganan error (server tidak mati) ----------
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Terjadi kesalahan: ' + err.message + ' <br><a href="/">Kembali</a>');
});

// ---------- Jalankan: siapkan database dulu, baru server ----------
async function start() {
  await initDatabase();
  app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
}

start();
