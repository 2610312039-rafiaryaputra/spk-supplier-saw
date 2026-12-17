// Model Penilaian: nilai satu supplier untuk satu kriteria
// Tabel ini menjadi penghubung (junction table) antara Supplier dan Kriteria
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Penilaian = sequelize.define('Penilaian', {
  id:         { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  supplierId: { type: DataTypes.INTEGER, allowNull: false },
  kriteriaId: { type: DataTypes.INTEGER, allowNull: false },
  nilai:      { type: DataTypes.FLOAT, allowNull: false }
});

module.exports = Penilaian;
