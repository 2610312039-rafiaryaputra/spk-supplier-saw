// =====================================================
// aiService: analisis hasil ranking dengan Groq AI
// =====================================================
// Jika GROQ_API_KEY kosong atau API gagal, dipakai analisis cadangan (fallback)
// supaya halaman Hasil tidak pernah error.

// Endpoint Groq (format kompatibel OpenAI)
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'openai/gpt-oss-120b';

// Fallback: narasi otomatis berdasarkan selisih skor
function analisisFallback(hasil) {
  const juara = hasil[0];
  if (hasil.length === 1) {
    return `${juara.nama} adalah satu-satunya supplier dengan skor ${juara.skor.toFixed(4)}.`;
  }
  const kedua = hasil[1];
  const selisih = juara.skor - kedua.skor;
  const persen = (selisih / kedua.skor) * 100;
  const unggulan = [...juara.detail].sort((a, b) => b.terbobot - a.terbobot)[0];

  const tingkat = persen >= 5 ? 'unggul cukup jauh' : 'unggul tipis';
  return `${juara.nama} direkomendasikan sebagai supplier terbaik dengan skor ${juara.skor.toFixed(4)}, ` +
    `${tingkat} atas ${kedua.nama} (selisih ${selisih.toFixed(4)} atau ${persen.toFixed(1)}%). ` +
    `Kontribusi terbesarnya berasal dari kriteria ${unggulan.nama}. ` +
    (persen >= 5
      ? `Perusahaan dapat menjadikan ${juara.nama} sebagai supplier utama.`
      : `Karena selisihnya kecil, ${kedua.nama} layak disiapkan sebagai supplier cadangan.`);
}

// Analisis utama: minta Groq membuat 1 paragraf rekomendasi
async function buatAnalisis(hasil) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return { sumber: 'Analisis otomatis (GROQ_API_KEY belum diisi)', teks: analisisFallback(hasil) };
  }

  const ringkasan = hasil.map(h =>
    `${h.ranking}. ${h.nama} - skor ${h.skor.toFixed(4)} (` +
    h.detail.map(d => `${d.nama}: ${d.nilai}`).join(', ') + ')'
  ).join('\n');

  const prompt =
    'Kamu adalah analis pengadaan di perusahaan manufaktur. Berikut hasil ranking supplier ' +
    'dengan metode SAW:\n' + ringkasan +
    '\n\nTulis 1 paragraf analisis (bahasa Indonesia, maksimal 5 kalimat) tentang supplier ' +
    'terbaik yang direkomendasikan beserta alasannya.';

  try {
    const response = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [{ role: 'user', content: prompt }]
      }),
      signal: AbortSignal.timeout(15000) // batas tunggu 15 detik
    });
    if (!response.ok) {
      // Tampilkan pesan error dari Groq supaya penyebabnya jelas
      const errorBody = await response.text();
      console.error('Detail error Groq:', errorBody);
      throw new Error('HTTP ' + response.status);
    }

    const data = await response.json();
    // Ambil teks dengan aman: jika strukturnya tidak sesuai, hasilnya undefined (tidak crash)
    const teks = data?.choices?.[0]?.message?.content;
    if (!teks) throw new Error('Respons Groq tidak berisi teks');
    return { sumber: `Groq AI (${GROQ_MODEL})`, teks };
  } catch (err) {
    console.error('Groq gagal, memakai fallback:', err.message);
    return { sumber: 'Analisis otomatis (Groq gagal dihubungi)', teks: analisisFallback(hasil) };
  }
}

module.exports = { buatAnalisis };
