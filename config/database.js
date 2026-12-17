// =====================================================
// KONFIGURASI DATABASE (Sequelize + SQLite)
// =====================================================
const { Sequelize } = require('sequelize');
const path = require('path');

// Database disimpan di file database.sqlite pada folder proyek
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: false // agar query SQL tidak memenuhi terminal
});

module.exports = sequelize;
