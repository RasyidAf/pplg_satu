# DESIGN.md — Visual Design System
## SMK Negeri 1 Jatiroto — Digital Yearbook Kelas PPLG 1

---

## 1. Design Direction

### Konsep: *"Faded Polaroid"*
Desain terinspirasi dari foto polaroid lama — hangat, sedikit pudar, dan penuh nostalgia. Dikombinasikan dengan glassmorphism modern agar terasa kontemporer tanpa kehilangan kesan vintage. Setiap elemen dirancang untuk membangkitkan rasa *rindu* sekaligus *kebanggaan*.

**Tiga kata kunci desain:**
> **Warm · Nostalgic · Delicate**

---

## 2. Color Palette

```
Primary Background   #F5F0E8   Warm Cream
Surface / Card       #FDF8F2   Off-White Ivory  
Glass Surface        rgba(253, 248, 242, 0.55)   Ivory Glass
Accent Primary       #C9847A   Dusty Rose
Accent Secondary     #D4A373   Warm Sand
Text Primary         #3B2F2F   Deep Espresso
Text Secondary       #7A6660   Muted Mocha
Text Muted           #B5A49E   Soft Taupe
Border / Divider     rgba(201, 132, 122, 0.2)   Rose Whisper
Shadow               rgba(59, 47, 47, 0.08)   Espresso Shadow
```

### Penggunaan Warna

| Elemen | Warna |
|---|---|
| Background halaman | `#F5F0E8` |
| Polaroid card | `#FDF8F2` Off-White Ivory |
| Heading utama | `#3B2F2F` Deep Espresso |
| Body text | `#7A6660` Muted Mocha |
| Tombol primary | `#C9847A` Dusty Rose |
| Tombol hover | `#D4A373` Warm Sand |
| Quote text | `#C9847A` italic |
| Badge jabatan pengurus | `#D4A373` background, teks `#3B2F2F` Espresso |
| Badge anggota biasa | tidak ada badge |

---

## 3. Typography

### Font Pairing

| Role | Font | Karakteristik |
|---|---|---|
| **Display** | `Playfair Display` | Serif elegan, klasik, nostalgik |
| **Body** | `Inter` | Clean, modern, readable |
| **Accent / Quote** | `Playfair Display` italic | Untuk quotes siswa |
| **Label / Badge** | `Inter` semibold | Nama jabatan, nomor absen |

### Import (Google Fonts)
```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600&display=swap');
```

### Type Scale

| Token | Size | Weight | Usage |
|---|---|---|---|
| `display-xl` | 3.5rem / 56px | 700 | Hero headline |
| `display-lg` | 2.5rem / 40px | 600 | Section title |
| `display-md` | 1.75rem / 28px | 600 | Nama siswa di modal |
| `heading-sm` | 1.25rem / 20px | 600 | Nama siswa di card |
| `body-lg` | 1rem / 16px | 400 | Body text utama |
| `body-sm` | 0.875rem / 14px | 400 | Nomor absen, caption |
| `quote` | 1rem / 16px | 400 italic | Quotes siswa |

---

## 4. Glassmorphism System

Digunakan pada modal dan teacher card:

```css
/* Modal Glass */
.glass-modal {
  background: rgba(253, 248, 242, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(201, 132, 122, 0.25);
  border-radius: 24px;
  box-shadow: 0 20px 60px rgba(59, 47, 47, 0.15);
}

/* Teacher Card Glass */
.glass-card {
  background: rgba(253, 248, 242, 0.55);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(201, 132, 122, 0.2);
  border-radius: 16px;
  box-shadow: 
    0 4px 24px rgba(59, 47, 47, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);
}
```

### Noise Texture Overlay
```css
.grain-overlay::after {
  content: '';
  position: fixed;
  inset: 0;
  opacity: 0.03;
  pointer-events: none;
  z-index: 9999;
}
```

---

## 5. Spacing & Layout

### Grid Siswa
```
Desktop (lg): 4 kolom polaroid card
Tablet (md):  3 kolom polaroid card
Mobile (sm):  2 kolom polaroid card
```

Card diurutkan berdasarkan **nomor absen (1–34)**, bukan secara acak.

### Border Radius
| Elemen | Radius |
|---|---|
| Polaroid card | `4px` (sedikit rounded, kesan kertas foto) |
| Modal | `24px` |
| Tombol | `999px` (pill) |
| Badge jabatan | `4px` |
| Foto profil dalam modal | `8px` |
| Teacher card | `16px` |

---

## 6. Komponen UI

### 6.1 Polaroid Card Siswa

Card bergaya foto polaroid: foto mengisi bagian atas, border putih tebal di sekeliling foto, dan area keterangan di bawah seperti "caption" polaroid.

```
┌─────────────────────────┐
│  ┌───────────────────┐  │  ← border putih polaroid
│  │                   │  │
│  │    [FOTO SISWA]   │  │  ← foto 3:4
│  │                   │  │
│  │  [badge jabatan]  │  │  ← badge di sudut kiri bawah foto (jika ada)
│  └───────────────────┘  │
│                         │
│  01 · Ahmad Fauzi       │  ← nomor absen · nama
│  @instagram_user        │  ← instagram
│  "Quote siswa di sini   │  ← quotes italic
│   dalam italic..."      │
└─────────────────────────┘
```

**CSS Polaroid:**
```css
.polaroid-card {
  background: #FDF8F2;
  padding: 10px 10px 20px 10px;  /* border polaroid lebih tebal di bawah */
  box-shadow: 
    0 4px 12px rgba(59, 47, 47, 0.12),
    0 1px 3px rgba(59, 47, 47, 0.08);
  border-radius: 4px;
}

.polaroid-card img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  display: block;
}

.polaroid-caption {
  padding-top: 10px;
  font-family: 'Inter', sans-serif;
}
```

**Badge Jabatan (label di atas foto):**
```css
.role-badge {
  position: absolute;
  bottom: 8px;
  left: 8px;
  background: #D4A373;
  color: #3B2F2F;
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 4px;
}
```

**Rotasi & Hover (Polaroid Grid Effect):**
```css
/* Rotasi acak agar terasa seperti tumpukan foto */
.polaroid-card:nth-child(odd)  { transform: rotate(1deg); }
.polaroid-card:nth-child(even) { transform: rotate(-1deg); }
.polaroid-card:nth-child(3n)   { transform: rotate(2deg); }

/* Hover: straighten dan scale */
.polaroid-card:hover {
  transform: rotate(0deg) scale(1.04);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 10;
}
```

---

### 6.2 Modal Detail Siswa

```
┌─────────────────────────────────────────┐  ← overlay blur
│                                         │
│  ┌─────────────────────────────────┐    │
│  │  [X]                            │    │
│  │                                 │    │
│  │  [FOTO]   Nama Lengkap          │    │
│  │           PPLG 1                │    │
│  │           [badge jabatan]       │    │
│  │                                 │    │
│  │  "Quote siswa..."               │    │
│  │                                 │    │
│  │  ────────────────────           │    │
│  │                                 │    │
│  │  📍 Alamat lengkap  🔒          │    │
│  │  📱 Nomor HP        🔒          │    │
│  │  📸 @instagram                  │    │
│  │                                 │    │
│  └─────────────────────────────────┘    │
│                                         │
└─────────────────────────────────────────┘
```

---

### 6.3 Teacher Card (Wali Kelas)

Ditampilkan di bagian paling bawah halaman, 3 card berjejer horizontal.

```
┌─────────────────────────────────────────────────────────┐
│                   WALI KELAS PPLG 1                     │
│                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  ┌────────┐  │  │  ┌────────┐  │  │  ┌────────┐  │  │
│  │  │ [FOTO] │  │  │  │ [FOTO] │  │  │  │ [FOTO] │  │  │
│  │  └────────┘  │  │  └────────┘  │  │  └────────┘  │  │
│  │  Nama Guru   │  │  Nama Guru   │  │  Nama Guru   │  │
│  │  Mat. Pel.   │  │  Mat. Pel.   │  │  Mat. Pel.   │  │
│  │  Kelas 10    │  │  Kelas 11    │  │  Kelas 12    │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
```

Layout: 3 kolom pada desktop, stack vertikal pada mobile.

---

### 6.4 Map Embed Section

Ditempatkan di footer.

```astro
<!-- MapEmbed.astro -->
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!...SMKN1Jatiroto"
  width="100%"
  height="400"
  style="border:0; border-radius:16px;"
  allowfullscreen=""
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade"
/>
```

---

## 7. Animasi & Motion

### Filosofi
> Animasi harus terasa seperti *halaman yang bernapas* — bukan showcase efek. Seluruh pengalaman dirancang sebagai **satu perjalanan sinematik dari atas ke bawah**: dibuka dengan narasi teks, mengalir melalui tiap section dengan karakternya masing-masing, dan berakhir dengan tenang di footer. Setiap motion punya tujuan: mengarahkan perhatian, memberi konteks transisi, atau mempertegas nuansa nostalgia.

---

### A. Intro Sequence — Narasi Nostalgia (Page Load)

Saat halaman pertama kali dibuka, layar menampilkan **teks naratif singkat** sebelum konten utama muncul. Ini adalah "pintu masuk" emosional ke yearbook.

#### Urutan Intro:
```
[1] Layar cream kosong (background #F5F0E8)
[2] Teks narasi line 1 fade in  →  diam sebentar
[3] Teks narasi line 2 fade in  →  diam sebentar
[4] Kedua teks fade out bersamaan
[5] Hero section fade + slide up masuk
[6] Scroll indicator muncul (panah / teks "scroll")
```

#### Teks Narasi (placeholder — wajib diganti konten asli):
```
Line 1: "Tiga tahun berlalu, tapi beberapa momen tidak pernah pergi."
Line 2: "Ini adalah cerita kita."
```

**Aturan teks narasi:**
- Maksimal **2 baris**, masing-masing ≤ 10 kata
- Font: `Playfair Display` italic, ukuran `display-lg` (2.5rem)
- Warna: `#3B2F2F` Deep Espresso, centered
- Tidak ada border, background, atau elemen lain — teks murni di tengah layar

#### GSAP Intro Timeline:
```js
const introTl = gsap.timeline({ onComplete: revealHero });

introTl
  // [1] Pastikan layar kosong
  .set('.intro-overlay', { opacity: 1 })

  // [2] Line 1 muncul
  .from('.intro-line-1', {
    opacity: 0, y: 16,
    duration: 0.9,
    ease: 'power2.out'
  })
  .to({}, { duration: 0.8 })   // jeda baca

  // [3] Line 2 muncul
  .from('.intro-line-2', {
    opacity: 0, y: 16,
    duration: 0.9,
    ease: 'power2.out'
  })
  .to({}, { duration: 1.0 })   // jeda baca lebih lama

  // [4] Semua teks fade out
  .to('.intro-text', {
    opacity: 0,
    duration: 0.6,
    ease: 'power2.in'
  })

  // [5] Overlay fade out → hero muncul
  .to('.intro-overlay', {
    opacity: 0,
    duration: 0.8,
    ease: 'power2.inOut'
  });

function revealHero() {
  document.querySelector('.intro-overlay').style.display = 'none';
  // Hero animation dilanjutkan (lihat section B)
}
```

#### HTML Intro Overlay:
```html
<div class="intro-overlay" style="
  position: fixed; inset: 0; z-index: 9998;
  background: #F5F0E8;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 1rem;
">
  <p class="intro-text intro-line-1">...</p>
  <p class="intro-text intro-line-2">...</p>
</div>
```

---

### B. Hero Section — Reveal Setelah Intro

Setelah overlay hilang, hero masuk dengan urutan stagger:

```js
gsap.timeline({ delay: 0.1 })
  .from('.hero-eyebrow', {
    opacity: 0, y: 24,
    duration: 0.7, ease: 'power2.out'
  })
  .from('.hero-title', {
    opacity: 0, y: 32,
    duration: 0.9, ease: 'power2.out'
  }, '-=0.4')
  .from('.hero-tagline', {
    opacity: 0, y: 20,
    duration: 0.6, ease: 'power2.out'
  }, '-=0.4')
  .from('.hero-scroll-indicator', {
    opacity: 0,
    duration: 0.5
  }, '-=0.2')
```

**Scroll Indicator:**
```css
/* Panah / teks "scroll ke bawah" di hero, animasi bounce loop */
.hero-scroll-indicator {
  animation: bounce 2s ease-in-out infinite;
}
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(8px); }
}
```

---

### C. Section Title — Scroll Reveal (Semua Section)

Setiap judul section menggunakan animasi yang konsisten: **teks slide dari bawah + fade**, dengan underline/divider yang "tumbuh" dari kiri.

```js
gsap.utils.toArray('.section-title').forEach(title => {
  gsap.from(title, {
    scrollTrigger: {
      trigger: title,
      start: 'top 85%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 28,
    duration: 0.7,
    ease: 'power2.out'
  });
});

// Divider "tumbuh" dari kiri
gsap.utils.toArray('.section-divider').forEach(el => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: 'top 85%' },
    scaleX: 0,
    transformOrigin: 'left center',
    duration: 0.8,
    ease: 'power2.out'
  });
});
```

---

### D. Grid Siswa — Polaroid Stagger Reveal

Card polaroid muncul bergelombang saat section masuk viewport — seperti foto-foto yang dijatuhkan satu per satu ke meja.

```js
gsap.from('.polaroid-card', {
  scrollTrigger: {
    trigger: '.students-grid',
    start: 'top 75%',
  },
  opacity: 0,
  y: 48,
  rotation: 0,           // mulai dari 0, rotasi acak diterapkan setelah reveal
  scale: 0.92,
  stagger: {
    amount: 1.8,         // total durasi stagger untuk 34 card
    from: 'start',
    ease: 'power1.inOut'
  },
  duration: 0.55,
  ease: 'power2.out',
  onComplete: applyPolaroidRotation  // terapkan rotasi acak setelah reveal
})

function applyPolaroidRotation() {
  // Rotasi polaroid diterapkan setelah semua card muncul
  // agar tidak mengganggu animasi reveal
}
```

**Catatan:** Rotasi polaroid (nth-child odd/even/3n) hanya aktif **setelah** card selesai reveal, bukan selama animasi masuk.

---

### E. Section Wali Kelas — Parallax + Stagger

Teacher card masuk dengan parallax ringan — terasa seperti foto yang naik dari bawah frame.

```js
// Section title parallax saat scroll mendekat
gsap.from('.teachers-title', {
  scrollTrigger: {
    trigger: '.teachers-section',
    start: 'top 80%',
    scrub: 1.5,           // parallax smooth
  },
  y: 40,
  opacity: 0,
});

// Teacher cards stagger dengan jeda lebih panjang (hanya 3 card)
gsap.from('.teacher-card', {
  scrollTrigger: {
    trigger: '.teachers-section',
    start: 'top 70%',
  },
  opacity: 0,
  y: 50,
  scale: 0.95,
  stagger: 0.2,
  duration: 0.65,
  ease: 'power2.out'
})
```

---

### F. Footer & Maps — Fade Up Tenang

Footer masuk perlahan — tidak dramatis, seperti halaman yang menutup dengan tenang.

```js
gsap.from('.footer-content', {
  scrollTrigger: {
    trigger: '.footer',
    start: 'top 85%',
  },
  opacity: 0,
  y: 30,
  duration: 0.8,
  ease: 'power1.out'
});

gsap.from('.map-embed', {
  scrollTrigger: {
    trigger: '.map-embed',
    start: 'top 85%',
  },
  opacity: 0,
  scale: 0.97,
  duration: 0.9,
  ease: 'power2.out'
});
```

---

### G. Modal — Open/Close

```js
// Open
gsap.fromTo('.modal-overlay',
  { opacity: 0 },
  { opacity: 1, duration: 0.25, ease: 'power2.out' }
)
gsap.fromTo('.modal-content',
  { scale: 0.92, opacity: 0, y: 20 },
  { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: 'back.out(1.4)' }
)

// Close
gsap.to('.modal-content', { scale: 0.95, opacity: 0, y: 10, duration: 0.2 })
gsap.to('.modal-overlay', { opacity: 0, duration: 0.2, onComplete: closeModal })
```

---

### Ringkasan Karakter Animasi Per Section

| Section | Karakter animasi | Teknik |
|---|---|---|
| **Intro overlay** | Tenang, puitis, sinematik | Fade in/out teks, timeline sequential |
| **Hero** | Hangat, mengundang | Stagger slide-up |
| **Grid siswa** | Organik, seperti foto dijatuhkan | Stagger reveal + rotasi setelah masuk |
| **Wali kelas** | Berwibawa, halus | Parallax title + stagger card |
| **Footer** | Tenang, menutup | Fade up ringan |

---

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

```js
// Jika user prefer reduced motion, skip intro dan langsung tampilkan konten
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelector('.intro-overlay').style.display = 'none';
  // Tampilkan semua konten tanpa animasi
}
```

---

## 8. Responsive Breakpoints

| Breakpoint | Width | Perubahan utama |
|---|---|---|
| `sm` | 640px | Grid 2 kolom, font display lebih kecil |
| `md` | 768px | Grid 3 kolom, modal full-width |
| `lg` | 1024px | Grid 4 kolom, layout penuh |
| `xl` | 1280px | Max container width, padding lebih besar |

### Mobile Considerations
- Modal pada mobile: **full-screen bottom sheet** bukan center popup
- Polaroid card: foto aspect ratio tetap `3:4`
- Teacher section: stack vertikal (1 kolom) pada mobile
- Maps embed: height dikurangi ke 280px pada mobile

---

## 9. Iconography & Assets

### Icons (Lucide Icons)
```
📍 MapPin      → alamat
📱 Phone       → nomor HP  
📸 Instagram   → link Instagram
```

### Foto Placeholder
```css
.photo-placeholder {
  background: linear-gradient(135deg, #D4A373 0%, #C9847A 100%);
  aspect-ratio: 3 / 4;
}
```

### Dekorasi
- Subtle dot pattern di background hero
- Thin horizontal divider dengan gradient fade antar section
- Floating soft-blurred circles di background (opacity rendah) untuk depth

---

## 10. Tailwind Config

```js
// tailwind.config.mjs
export default {
  theme: {
    extend: {
      colors: {
        cream:   '#F5F0E8',
        ivory:   '#FDF8F2',
        rose: {
          dusty:   '#C9847A',
          whisper: 'rgba(201, 132, 122, 0.2)',
        },
        sand: '#D4A373',
        espresso: {
          deep:  '#3B2F2F',
          muted: '#7A6660',
          soft:  '#B5A49E',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body:    ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        glass: '12px',
        modal: '20px',
      },
      aspectRatio: {
        'photo': '3 / 4',
      }
    }
  }
}
```

---

## 11. Page Layout (Urutan Section)

```
┌──────────────────────────────────────┐
│           HERO SECTION               │  ← nama sekolah, PPLG 1, tagline
├──────────────────────────────────────┤
│                                      │
│         GRID SISWA (34 card)         │  ← polaroid, urut nomor absen
│                                      │
├──────────────────────────────────────┤
│         WALI KELAS (3 card)          │  ← kelas 10 · 11 · 12
├──────────────────────────────────────┤
│    FOOTER + GOOGLE MAPS EMBED        │  ← alamat & lokasi sekolah
└──────────────────────────────────────┘
```

---

## 12. Signature Element

> 🎯 **"The Polaroid Grid"** — Grid siswa ditampilkan dengan sedikit rotasi acak pada setiap card, seperti tumpukan foto polaroid yang disebar di meja. Efek ini subtle (max ±2°) agar tetap rapi tapi memberikan kesan organik dan nostalgik yang kuat. Saat hover, card kembali ke posisi `rotate(0deg)` — seperti mengambil satu foto dari tumpukan untuk dilihat lebih dekat.

Card diurutkan berdasarkan **nomor absen**, sehingga grid ini juga berfungsi sebagai daftar kelas yang teratur.
