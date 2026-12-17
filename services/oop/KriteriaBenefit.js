// =====================================================
// KriteriaBenefit (CHILD CLASS) - semakin BESAR semakin BAIK
// =====================================================
const KriteriaBase = require('./KriteriaBase');

class KriteriaBenefit extends KriteriaBase {
  // POLYMORPHISM: rumus normalisasi khusus benefit
  // r = nilai / nilai maksimum
  normalisasi(nilai, maxNilai) {
    return nilai / maxNilai;
  }
}

module.exports = KriteriaBenefit;
