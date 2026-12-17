// =====================================================
// ROUTES HASIL - ranking SAW, analisis AI, export JSON
// =====================================================
const express = require('express');
const router = express.Router();
const { hitungRanking } = require('../services/sawService');
const { buatAnalisis } = require('../services/aiService');
const { simpanHasil, fileHasilAda, FILE_HASIL } = require('../services/exportService');

router.get('/', async (req, res) => {
  const { kriteria, hasil } = await hitungRanking();       // async: query database

  if (hasil.length === 0) {
    return res.render('hasil', { title: 'Hasil', kriteria, hasil, analisis: null });
  }

  const analisis = await buatAnalisis(hasil);              // async: request ke Groq AI
  await simpanHasil({ hasil, analisis });                  // async: tulis file JSON

  res.render('hasil', { title: 'Hasil Perhitungan', kriteria, hasil, analisis });
});

router.get('/download', async (req, res) => {
  // Jika file belum ada, hitung & simpan dulu (tanpa analisis AI)
  if (!(await fileHasilAda())) {
    const { hasil } = await hitungRanking();
    await simpanHasil({ hasil });
  }
  res.download(FILE_HASIL, 'hasil-saw.json');
});

module.exports = router;
