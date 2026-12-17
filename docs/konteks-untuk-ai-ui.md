# Konteks Proyek: Sistem Pemilihan Supplier (SAW + AI)

Saya mahasiswa Teknik Industri. Saya sedang membuat aplikasi web untuk tugas akhir mata kuliah Logika Pemrograman, dan saya butuh **referensi/ide desain UI** supaya tampilannya lebih menarik dan profesional, tapi tetap sederhana.

## Tentang aplikasi
Aplikasi membantu perusahaan memilih supplier terbaik dengan metode **SAW (Simple Additive Weighting)**. Pengguna memasukkan data supplier dan nilai tiap kriteria, lalu aplikasi menghitung skor dan ranking. Hasil ranking kemudian dijelaskan oleh AI (Claude API) dalam bentuk paragraf rekomendasi.

Kriteria penilaian:
| Kriteria | Bobot | Jenis |
|---|---|---|
| Harga (Rp/unit) | 30% | Cost (makin kecil makin baik) |
| Kualitas (1-100) | 30% | Benefit (makin besar makin baik) |
| Waktu Kirim (hari) | 20% | Cost |
| Layanan (1-100) | 20% | Benefit |

## Teknologi (batasan penting)
- Node.js + Express 5
- **EJS** sebagai template, dengan `layout.ejs` (navbar + footer) via `express-ejs-layouts`
- Sequelize + SQLite
- **CSS biasa** dalam satu file `public/style.css` (tanpa framework, tanpa build step)
- Tidak ada JavaScript di sisi browser selain `confirm()` saat hapus
- Kode harus sederhana karena saya akan menjelaskannya baris per baris saat presentasi

## Halaman yang ada sekarang
1. **Beranda (`/`)**: judul, jumlah supplier, tombol "Tambah Supplier" dan "Lihat Ranking", tabel kriteria (nama, bobot, jenis), kotak rumus SAW.
2. **Data Supplier (`/supplier`)**: tabel semua supplier (no, nama, alamat, nilai 4 kriteria) dengan tombol Edit dan Hapus per baris.
3. **Form Tambah/Edit Supplier (`/supplier/tambah`, `/supplier/:id/edit`)**: input nama, alamat, kontak, lalu 4 input angka untuk nilai kriteria; tombol Simpan dan Batal.
4. **Hasil (`/hasil`)**: tabel ranking (ranking, supplier, skor V; baris juara diberi warna hijau), kotak "Analisis" berisi teks dari AI, tabel detail normalisasi (r dan w×r per kriteria), tombol Download Hasil (JSON).

## Gaya saat ini
- Navbar biru tua (#1e3a5f) dengan link putih, latar halaman abu muda (#f4f6f8)
- Kartu putih dengan sudut membulat dan bayangan tipis
- Tabel dengan header biru muda (#e8eef5), garis abu
- Tombol biru tua; tombol hapus merah
- Font Segoe UI / Arial, lebar konten maksimal 1000px

## Yang saya minta
Tolong beri saya **referensi dan saran UI** untuk aplikasi ini:
1. Konsep gaya visual yang cocok untuk aplikasi pendukung keputusan / dashboard pengadaan (warna, font, nuansa).
2. Saran tata letak untuk tiap halaman di atas, terutama halaman **Hasil** (cara menampilkan ranking dan skor agar mudah dibaca, misalnya kartu juara atau bar skor).
3. Contoh produk/website nyata yang tampilannya bisa dijadikan inspirasi.
4. Bila memungkinkan, contoh potongan CSS atau HTML/EJS sederhana yang tetap memakai CSS biasa (tanpa Tailwind/Bootstrap/React), supaya bisa langsung saya terapkan.
