# PRD — Digital Yearbook Website
## SMK Negeri 1 Jatiroto — Kelas PPLG 1

**Versi:** 1.1  
**Tanggal:** Juni 2026  
**Status:** Draft  

---

## 1. Overview

### 1.1 Deskripsi Produk
Website yearbook digital khusus untuk **kelas PPLG 1** SMK Negeri 1 Jatiroto. Menampilkan profil seluruh 34 siswa, informasi wali kelas per tingkat (kelas 10, 11, 12), dan informasi sekolah. Website dirancang sebagai kenang-kenangan digital yang dapat diakses publik.

> **Catatan penting:** Kelas 1, 2, dan 3 merujuk pada kelas yang **sama** (PPLG 1) dengan **anggota yang sama** (34 siswa), hanya berbeda tingkatan (kelas 10 → 11 → 12) dan wali kelasnya saja. Ini **bukan** tiga kelas berbeda.

### 1.2 Tujuan
- Mengabadikan momen dan identitas setiap siswa dalam format digital yang modern
- Memberikan akses mudah ke informasi profil anggota kelas
- Menjadi media nostalgia yang dapat diakses kapan saja dan di mana saja

### 1.3 Target Pengguna
| Pengguna | Kebutuhan |
|---|---|
| Siswa PPLG 1 | Melihat profil teman, berbagi kenangan |
| Wali murid | Melihat profil anak dan teman sekelasnya |
| Alumni & guru | Mengakses kenangan angkatan |
| Publik umum | Mengenal profil kelas dan sekolah |

---

## 2. Scope & Batasan

### 2.1 In Scope
- Halaman profil seluruh 34 siswa PPLG 1
- Badge jabatan pengurus pada card siswa
- Profil 3 wali kelas (kelas 10, 11, 12)
- Lokasi sekolah dengan Google Maps embed
- **Intro overlay narasi nostalgia** — muncul saat halaman pertama dibuka
- **Animasi scroll per-section** berbasis GSAP + ScrollTrigger (medium intensity)
- Animasi modal open/close
- Responsive design (mobile & desktop)

### 2.2 Out of Scope (MVP)
- Fitur login / autentikasi user
- Upload foto mandiri oleh siswa
- Komentar atau interaksi sosial
- Backend / CMS dinamis (data disimpan di JSON statis)
- Notifikasi atau email
- Halaman per-tingkat / per-kelas terpisah

---

## 3. Fitur & Halaman

### 3.1 Halaman: Homepage (`/`) — Satu Halaman Penuh

Semua konten berada di **satu halaman** dengan scroll. Website ini adalah **pengalaman sinematik linear** — pengguna "berjalan" dari intro naratif hingga footer, dengan setiap section memiliki karakternya sendiri.

#### Urutan Pengalaman (dari atas ke bawah):

| # | Layer / Section | Keterangan |
|---|---|---|
| 0 | **Intro Overlay** | Teks narasi nostalgia muncul di layar penuh sebelum konten terlihat |
| 1 | **Hero Section** | Nama sekolah, nama kelas (PPLG 1), tahun lulus, tagline angkatan |
| 2 | **Grid Siswa** | Polaroid card seluruh 34 siswa, urut nomor absen |
| 3 | **Section Wali Kelas** | 3 wali kelas ditampilkan berdampingan |
| 4 | **Footer** | Nama sekolah, alamat, Google Maps embed |

#### Aturan Single-Page:
- **Tidak ada routing** — seluruh konten ada di `index.astro`, tidak ada halaman terpisah
- **Tidak ada refresh** — navigasi antar section hanya via scroll (tidak ada link `href` ke halaman lain)
- **Scroll adalah satu-satunya navigasi** — tidak perlu navbar/menu
- Semua section dirender dari awal (SSG Astro), animasi ditangani client-side via GSAP

#### Intro Overlay — Aturan Produk:
- Intro overlay **wajib muncul** setiap kali halaman pertama kali dibuka (tidak di-cache atau di-skip)
- Intro overlay **menutup otomatis** setelah sequence selesai — tidak ada tombol skip di MVP
- Teks narasi di intro adalah **konten yang bisa diubah** di `src/data/intro.json` atau di-hardcode di komponen
- Durasi total intro: ±4–5 detik sebelum hero terlihat

---

### 3.2 Komponen: Polaroid Card Siswa

Card bergaya foto polaroid, disusun dalam grid urut nomor absen.

**Tampil di card (tanpa klik):**
| Data | Keterangan |
|---|---|
| Foto siswa | Aspek rasio 3:4, dengan border polaroid |
| Badge jabatan | Hanya muncul jika siswa punya jabatan pengurus; ditampilkan sebagai label di sudut foto |
| Nomor absen | Ditampilkan kecil di bawah foto |
| Nama lengkap | Di bawah nomor absen |
| Instagram | Username, bisa diklik |
| Quotes | Teks italic di bawah nama |

**Interaksi:**
- Klik card → buka modal detail siswa
- Hover: card straighten ke `rotate(0deg)` + scale sedikit
- Rotasi polaroid: card ganjil/genap/kelipatan-3 sedikit miring (±1–2°)

---

### 3.3 Komponen: Modal Detail Siswa

**Trigger:** Klik pada card siswa

**Konten yang tampil di modal:**
| Data | Visibility |
|---|---|
| Foto | ✅ Selalu tampil |
| Nama lengkap | ✅ Selalu tampil |
| Kelas | ✅ Selalu tampil (PPLG 1) |
| Jabatan pengurus | ✅ Tampil jika ada |
| Instagram | ✅ Selalu tampil (link) |
| Quotes | ✅ Selalu tampil |
| Nomor HP | 🔒 Hanya tampil di modal |
| Alamat | 🔒 Hanya tampil di modal |

**Interaksi:**
- Animasi masuk modal (scale + fade)
- Klik di luar modal atau tombol X untuk tutup
- Tombol Instagram langsung buka link profil di tab baru

---

### 3.4 Section: Wali Kelas

Ditampilkan di bagian paling bawah halaman, sebelum footer.

**Konten:** 3 card wali kelas ditampilkan berdampingan (atau vertikal di mobile):
- Wali Kelas 10 PPLG 1
- Wali Kelas 11 PPLG 1
- Wali Kelas 12 PPLG 1

Setiap card menampilkan: foto, nama lengkap, mata pelajaran yang diampu, label tingkat kelas.

---

## 4. Struktur Data

### 4.1 Data Siswa (`students.json`)
```json
{
  "id": "string",
  "absen": "number (1–34)",
  "name": "string",
  "nickname": "string",
  "photo": "string (path)",
  "quote": "string",
  "instagram": "string (username)",
  "phone": "string",
  "address": "string",
  "role": "string | null"
}
```

**Daftar nilai `role` yang valid:**
```
"ketua"
"wakil_ketua"
"bendahara_1"
"bendahara_2"
"sekretaris_1"
"sekretaris_2"
"seksi_perlengkapan_1"
"seksi_perlengkapan_2"
"seksi_kesehatan_1"
"seksi_kesehatan_2"
"seksi_olahraga_1"
"seksi_olahraga_2"
"seksi_kebersihan_1"
"seksi_kebersihan_2"
"keamanan_1"
"keamanan_2"
null  // siswa tanpa jabatan (anggota)
```

**Label badge yang ditampilkan per role:**
| role | Label Badge |
|---|---|
| ketua | Ketua Kelas |
| wakil_ketua | Wakil Ketua |
| bendahara_1 | Bendahara I |
| bendahara_2 | Bendahara II |
| sekretaris_1 | Sekretaris I |
| sekretaris_2 | Sekretaris II |
| seksi_perlengkapan_1 | Perlengkapan I |
| seksi_perlengkapan_2 | Perlengkapan II |
| seksi_kesehatan_1 | Kesehatan I |
| seksi_kesehatan_2 | Kesehatan II |
| seksi_olahraga_1 | Olahraga I |
| seksi_olahraga_2 | Olahraga II |
| seksi_kebersihan_1 | Kebersihan I |
| seksi_kebersihan_2 | Kebersihan II |
| keamanan_1 | Keamanan I |
| keamanan_2 | Keamanan II |
| null | *(tidak ada badge)* |

### 4.2 Data Wali Kelas (`teachers.json`)
```json
[
  {
    "grade": 10,
    "name": "string",
    "photo": "string (path)",
    "subject": "string"
  },
  {
    "grade": 11,
    "name": "string",
    "photo": "string (path)",
    "subject": "string"
  },
  {
    "grade": 12,
    "name": "string",
    "photo": "string (path)",
    "subject": "string"
  }
]
```

> **Tidak ada lagi `classes.json`** — karena hanya ada satu kelas (PPLG 1), data kelas di-hardcode langsung di layout.

---

## 5. Tech Stack

| Layer | Teknologi |
|---|---|
| Framework | Astro JS |
| Styling | Tailwind CSS |
| Animasi | GSAP + ScrollTrigger |
| Data | JSON statis (lokal) |
| Maps | Google Maps Embed API |
| Hosting | Vercel / Netlify (gratis) |
| Gambar | Lokal (`/public/photos/`) |

---

## 6. Struktur Folder

```
smkn1-yearbook/
├── public/
│   └── photos/
│       ├── students/        ← foto siswa (nama file: absen.jpg, contoh: 01.jpg)
│       └── teachers/        ← foto wali kelas
├── src/
│   ├── components/
│   │   ├── IntroOverlay.astro      ← intro narasi nostalgia (full-screen, z-index tinggi)
│   │   ├── StudentCard.astro       ← polaroid card + badge jabatan
│   │   ├── StudentModal.astro      ← modal detail siswa
│   │   ├── TeacherCard.astro       ← card wali kelas
│   │   └── MapEmbed.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   └── index.astro             ← satu halaman penuh
│   └── data/
│       ├── students.json           ← 34 siswa PPLG 1
│       ├── teachers.json           ← 3 wali kelas (grade 10, 11, 12)
│       └── intro.json              ← teks narasi intro (line1, line2)
├── src/
│   └── scripts/
│       └── animations.js           ← semua GSAP timeline (intro + scroll)
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

---

## 7. Non-Functional Requirements

| Aspek | Target |
|---|---|
| Performance | Lighthouse score ≥ 90 |
| Load time | < 2 detik pada koneksi 4G |
| Responsive | Mobile-first, breakpoint sm/md/lg |
| Browser support | Chrome, Firefox, Safari, Edge (2 versi terakhir) |
| Aksesibilitas | Alt text pada semua gambar, keyboard navigable |

---

## 8. Privasi & Keamanan Data

- Nomor HP dan alamat **tidak dirender dalam HTML awal** — diload via JS saat modal terbuka
- Tidak ada form input dari user publik
- Tidak ada database — data statis tidak bisa dimanipulasi dari luar
- Disarankan mendapat persetujuan seluruh 34 siswa sebelum data dipublikasikan

---

## 9. Timeline Estimasi

| Fase | Aktivitas | Estimasi |
|---|---|---|
| Setup | Init Astro + Tailwind + GSAP, struktur folder | 1 hari |
| Data | Input data JSON 34 siswa, 3 wali kelas, teks intro | 1–2 hari |
| UI | Build semua komponen & halaman | 3–4 hari |
| Animasi | Intro overlay sequence, GSAP scroll per-section, modal | 2–3 hari |
| Testing | Responsiveness, browser test, data check, timing animasi | 1 hari |
| Deploy | Push ke Vercel/Netlify | < 1 hari |
| **Total** | | **~8–12 hari** |

---

## 10. Success Metrics

- Semua 34 siswa memiliki profil yang lengkap dan foto yang tampil dengan baik
- Badge jabatan muncul dengan benar pada card siswa yang punya jabatan
- Modal detail siswa berfungsi di semua browser target
- Website dapat diakses di mobile tanpa masalah layout
- Load time homepage < 2 detik
- Tidak ada data sensitif (HP, alamat) yang terekspos sebelum interaksi user
