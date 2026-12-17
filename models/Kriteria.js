// Model Kriteria: aspek penilaian supplier (harga, kualitas, dll)
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Kriteria = sequelize.define('Kriteria', {
  kode:   { type: DataTypes.STRING, allowNull: false },          // contoh: C1
  nama:   { type: DataTypes.STRING, allowNull: false },          // contoh: Harga
  bobot:  { type: DataTypes.FLOAT, allowNull: false },           // contoh: 0.30
  jenis:  { type: DataTypes.ENUM('benefit', 'cost'), allowNull: false },
  satuan: { type: DataTypes.STRING }                             // contoh: Rp/unit
});

module.exports = Kriteria;
