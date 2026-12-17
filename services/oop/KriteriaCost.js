// =====================================================
// KriteriaCost (CHILD CLASS) - semakin KECIL semakin BAIK
// =====================================================
const KriteriaBase = require('./KriteriaBase');

class KriteriaCost extends KriteriaBase {
  // POLYMORPHISM: rumus normalisasi khusus cost
  // r = nilai minimum / nilai
  normalisasi(nilai, minNilai) {
    return minNilai / nilai;
  }
}

module.exports = KriteriaCost;
