// =====================================================
// ROUTES KRITERIA - lihat & ubah bobot (total bobot wajib 1.0)
// =====================================================
const express = require('express');
const router = express.Router();
const { Kriteria } = require('../models');

router.get('/', async (req, res) => {
  const kriteria = await Kriteria.findAll({ order: [['kode', 'ASC']] });
  res.render('kriteria/index', { title: 'Kriteria', kriteria, error: null, sukses: req.query.sukses });
});

router.post('/', async (req, res) => {
  const kriteria = await Kriteria.findAll({ order: [['kode', 'ASC']] });

  // Baca bobot baru dari form (input bernama bobot_<id>) lalu jumlahkan
  let total = 0;
  for (const k of kriteria) {
    const bobot = parseFloat(req.body['bobot_' + k.id]);
    if (isNaN(bobot) || bobot < 0) total = NaN;
    k.bobot = bobot; // simpan sementara (belum ke database)
    total += bobot;
  }

  // Validasi: total bobot harus 1.0 (toleransi pembulatan 0.0001)
  if (isNaN(total) || Math.abs(total - 1) > 0.0001) {
    return res.render('kriteria/index', {
      title: 'Kriteria', kriteria, sukses: null,
      error: `Total bobot harus 1.00 (100%). Total saat ini: ${isNaN(total) ? 'tidak valid' : total.toFixed(2)}.`
    });
  }

  for (const k of kriteria) await k.save(); // simpan ke database
  res.redirect('/kriteria?sukses=1');
});

module.exports = router;
