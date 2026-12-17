// Model Supplier: data perusahaan pemasok
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Supplier = sequelize.define('Supplier', {
  nama:   { type: DataTypes.STRING, allowNull: false },
  alamat: { type: DataTypes.STRING },
  kontak: { type: DataTypes.STRING }
});

module.exports = Supplier;
