# SPK Pemilihan Supplier – Metode SAW + Analisis AI

 ## KELOMPOK 3 #
 ### Nabilla Hamdani 2510312090
 ### RafI Aryaputra Gustian 2610312039
 ### Adrean Putra Widhiansyah 2610312052

Aplikasi web Sistem Pendukung Keputusan (SPK) untuk memilih supplier terbaik dengan metode
**SAW (Simple Additive Weighting)**. Hasil ranking dianalisis oleh **Groq AI** (`openai/gpt-oss-120b`)
untuk menghasilkan paragraf rekomendasi. Jika API key belum diisi atau Groq gagal dihubungi,
aplikasi otomatis memakai analisis cadangan berbasis selisih skor.

**Teknologi:** Node.js (CommonJS), Express 5, EJS + express-ejs-layouts, Sequelize + SQLite, CSS murni.

## Fitur

- **Beranda**: ringkasan KPI, tabel kriteria, dan rumus SAW
- **Supplier**: CRUD lengkap supplier beserta nilai 4 kriteria
- **Kriteria**: ubah bobot kriteria dengan validasi total bobot = 1.00
- **Hasil**: kartu supplier terbaik, analisis AI, ranking dengan progress bar, matriks normalisasi
- **Export**: unduh hasil perhitungan dalam bentuk file JSON

## Struktur Folder

```
supplier-saw/
├── app.js                     # Entry point: setup Express, routes, initDatabase()
├── config/
│   └── database.js            # Koneksi Sequelize ke SQLite
├── models/
│   ├── Supplier.js
│   ├── Kriteria.js
│   ├── Penilaian.js           # Tabel penghubung Supplier <-> Kriteria
│   └── index.js               # Relasi model + seeder data awal
├── services/
│   ├── oop/
│   │   ├── KriteriaBase.js    # Parent class
│   │   ├── KriteriaBenefit.js # extends KriteriaBase (r = nilai / max)
│   │   ├── KriteriaCost.js    # extends KriteriaBase (r = min / nilai)
│   │   ├── SupplierEntity.js  # Data supplier + nilai per kriteria
│   │   └── SAWCalculator.js   # Algoritma SAW
│   ├── sawService.js          # Database -> object OOP -> hitung SAW
│   ├── aiService.js           # Analisis Groq AI + fallback
│   └── exportService.js       # Simpan hasil ke JSON (fs.promises)
├── routes/
│   ├── supplierRoutes.js      # CRUD supplier
│   ├── kriteriaRoutes.js      # Kelola bobot kriteria
│   └── hasilRoutes.js         # Ranking, analisis, download
├── views/
│   ├── layout.ejs             # Template induk (navbar + footer)
│   ├── home.ejs
│   ├── hasil.ejs
│   ├── supplier/ (index.ejs, form.ejs)
│   └── kriteria/index.ejs
├── public/style.css
└── exports/                   # Hasil export JSON
```

## Diagram

### Class Diagram OOP (`services/oop/`)

```mermaid
classDiagram
    class KriteriaBase {
        +id
        +kode
        +nama
        +bobot
        +jenis
        +constructor(id, kode, nama, bobot, jenis)
        +normalisasi(nilai, nilaiEkstrem)
    }
    class KriteriaBenefit {
        +normalisasi(nilai, maxNilai) r = nilai / max
    }
    class KriteriaCost {
        +normalisasi(nilai, minNilai) r = min / nilai
    }
    class SupplierEntity {
        +id
        +nama
        +nilai
        +constructor(id, nama)
        +setNilai(kriteriaId, nilai)
        +getNilai(kriteriaId)
    }
    class SAWCalculator {
        +suppliers
        +kriteria
        +constructor(suppliers, kriteria)
        +hitungNilaiEkstrem()
        +hitung()
    }

    KriteriaBase <|-- KriteriaBenefit : extends
    KriteriaBase <|-- KriteriaCost : extends
    SAWCalculator o-- "*" SupplierEntity : suppliers
    SAWCalculator o-- "*" KriteriaBase : kriteria (Benefit/Cost)
    SAWCalculator ..> KriteriaBase : memanggil normalisasi() (polymorphism)
```

> `KriteriaBase.normalisasi()` melempar error (abstract); `KriteriaBenefit` dan `KriteriaCost` meng-override-nya.

### ERD Database (`models/`)

```mermaid
erDiagram
    SUPPLIER ||--o{ PENILAIAN : "memiliki"
    KRITERIA ||--o{ PENILAIAN : "dinilai pada"

    SUPPLIER {
        INTEGER id PK "auto increment (default Sequelize)"
        STRING nama "NOT NULL"
        STRING alamat
        STRING kontak
        DATETIME createdAt
        DATETIME updatedAt
    }
    KRITERIA {
        INTEGER id PK "auto increment (default Sequelize)"
        STRING kode "NOT NULL, contoh C1"
        STRING nama "NOT NULL, contoh Harga"
        FLOAT bobot "NOT NULL"
        ENUM jenis "NOT NULL: benefit | cost"
        STRING satuan
        DATETIME createdAt
        DATETIME updatedAt
    }
    PENILAIAN {
        INTEGER id PK "auto increment"
        INTEGER supplierId FK "NOT NULL, ON DELETE CASCADE"
        INTEGER kriteriaId FK "NOT NULL, ON DELETE CASCADE"
        FLOAT nilai "NOT NULL"
        DATETIME createdAt
        DATETIME updatedAt
    }
```

> `Supplier` dan `Kriteria` berelasi **many-to-many** melalui tabel penghubung `Penilaian`
> (`belongsToMany` dengan `through: Penilaian`). Secara fisik ini dua relasi one-to-many
> (`hasMany`/`belongsTo`), sehingga satu supplier punya banyak penilaian dan satu kriteria
> dinilai pada banyak supplier.

## Cara Instalasi

1. Install **Node.js** versi 22 atau lebih baru dari https://nodejs.org
2. Buka terminal di folder proyek, lalu install library:
   ```
   npm install
   ```
3. Buat file `.env` (jika belum ada) dengan isi:
   ```
   PORT=3000
   GROQ_API_KEY=
   ```
   Isi `GROQ_API_KEY` dengan API key dari https://console.groq.com/keys agar analisis memakai AI.
   Jika dikosongkan, aplikasi tetap berjalan memakai analisis otomatis.

## Cara Menjalankan

```
npm start
```

Buka browser ke **http://localhost:3000**.

Saat pertama dijalankan, database `database.sqlite` dibuat otomatis dan diisi data contoh
(4 kriteria dan 3 supplier). Untuk mengulang dari data awal, hapus file `database.sqlite` lalu jalankan lagi.

## Metode SAW

| Kode | Kriteria | Bobot | Jenis |
|---|---|---|---|
| C1 | Harga (Rp/unit) | 0.30 | Cost |
| C2 | Kualitas (1-100) | 0.30 | Benefit |
| C3 | Waktu Kirim (hari) | 0.20 | Cost |
| C4 | Layanan (1-100) | 0.20 | Benefit |

1. Normalisasi benefit: `r = nilai / nilai_maks`
2. Normalisasi cost: `r = nilai_min / nilai`
3. Skor akhir: `V = Σ (w × r)`; supplier dengan V terbesar adalah yang terbaik.

## Pemenuhan Rubrik

| Syarat | Letak di kode |
|---|---|
| OOP + inheritance + polymorphism | `services/oop/` – `KriteriaBenefit` & `KriteriaCost` meng-override `normalisasi()` |
| Algoritma matematis | `services/oop/SAWCalculator.js` |
| Promise / async-await | Query Sequelize, `fs.promises` di `exportService.js`, `fetch` di `aiService.js` |
| EJS + layout | `views/layout.ejs` + 5 halaman |
| Sequelize relasi + CRUD | `models/index.js` (one-to-many & many-to-many), CRUD di `routes/supplierRoutes.js` |
| Teknologi AI | `services/aiService.js` (Groq AI) |
