# Spesifikasi Desain: Perombakan Visual Style & Beranda BANI MANTAP

**Tanggal:** 2026-09-03  
**Status:** Approved  
**Ruang Lingkup:** Tahap 1 — Rombak Style Global & Halaman Beranda (Homepage)

---

## 1. Latar Belakang & Tujuan
BANI MANTAP adalah platform digital pelayanan publik dan aspirasi untuk H. Soni Daniswara (Ketua Badan Kehormatan · Komisi IV DPRD Kota Bandung 2024–2029, Fraksi PKB Dapil 5).
Halaman beranda saat ini masih sangat dasar dan belum memancarkan wibawa kepemimpinan serta kemudahan akses bantuan bagi warga.
Tujuan perombakan ini adalah:
1. Menetapkan sistem desain **Modern Civic Prestige & Warm Gold** dengan identitas hijau emerald berwibawa, aksen amber gold, dan kanvas bersih.
2. Merombak halaman beranda menjadi portal terpadu yang interaktif, menampilkan capaian nyata 5.141+ penerima SK bantuan, widget cek beasiswa instan, dan hotline darurat warga.
3. Memastikan kepatuhan aksesibilitas WCAG 2.2 Level AA dan performa Core Web Vitals tinggi.

---

## 2. Fondasi Style & Sistem Desain

### 2.1 Palet Warna & Semantic Tokens
- **Primary (Emerald Prestige)**: `#065F46` / `#047857` (HSL `160 84% 24%`)
- **Primary Dark (Hero Surface)**: `#022C22` / `#042F2E`
- **Secondary (Deep Slate)**: `#0F172A` (HSL `222 47% 11%`)
- **Accent (Warm Amber Gold)**: `#D97706` / `#F59E0B` (HSL `38 92% 50%`)
- **Canvas / Background**: `#F8FAFC`
- **Surface / Card**: `#FFFFFF` dengan subtle emerald tint border `rgba(4, 120, 87, 0.08)`
- **Muted Background**: `#F1F5F9` / `#ECFDF5`
- **Text Foreground**: `#0F172A` (Heading/Body utama, rasio kontras 12:1)
- **Muted Foreground**: `#475569` (rasio kontras 5:1)
- **Ring Focus**: `#059669` (Focus ring visible 2px, offset 2px)

### 2.2 Tipografi
- **Headings & Brand Title**: `Plus Jakarta Sans`
- **Body, Captions, & Numbers**: `Inter` / `Atkinson Hyperlegible`
- **Google Fonts Import**: Plus Jakarta Sans (500, 600, 700, 800) dan Inter (400, 500, 600)

### 2.3 Micro-Styling & Elevasi
- Glassmorphism Header: `bg-white/85 backdrop-blur-xl border-b border-slate-200/80`
- Radius kartu: `rounded-2xl` dan `rounded-3xl`
- Shadows: Card lift `shadow-sm hover:shadow-md hover:border-emerald-200`
- Spring animations: Framer Motion dengan `useReducedMotion` fallback

---

## 3. Arsitektur Komponen Halaman Beranda

### 3.1 Header Glassmorphism (`components/layout/Header.tsx`)
- Logo BANI MANTAP dengan badge wilayah "Dapil 5 Kota Bandung".
- Navigasi link dengan indikator active pill.
- Tombol aksi cepat: "Lapor Aspirasi" & tombol darurat hotline.

### 3.2 Hero Section Prestige (`components/sections/Hero.tsx`)
- Background: Deep Dark Emerald (`#022C22`) dengan ambient radial lighting halus.
- Kolom Kiri:
  - Badge Resmi: `🏛️ Ketua Badan Kehormatan · Komisi IV DPRD Kota Bandung`
  - Headline Utama: `Mengabdi Nyata untuk Warga Kota Bandung`
  - Subtitle deskriptif mengenai transparansi beasiswa & layanan warga.
  - KPI Stat Bar:
    - `5.141+` Penerima SK Terverifikasi
    - `9.362` Suara Amanah Rakyat
    - `2019` Pengabdian Relawan Bongsor
  - Dual Action: Button "Cek Status Bantuan" (Amber Gold) dan "Lapor Aspirasi" (Emerald Outline).
- Kolom Kanan:
  - Foto figur H. Soni Daniswara dengan ambient backglow.
  - 2 Floating Badge animasi: `100% By Name By Address` & `Ambulans Gratis 24 Jam`.

### 3.3 Quick Assistance Tracker (`components/sections/QuickTracker.tsx`)
- Komponen widget interaktif yang tumpang tindih (*overlap*) antara Hero dan konten bawah.
- Form pencarian instan untuk cek status bantuan beasiswa (PIP/KIP) dengan input NIK atau Nama Siswa.
- Memberikan tombol "Cari Data" yang mengarahkan langsung ke halaman hasil pencarian `/capaian/cek-pip?q=...`.

### 3.4 Bento Grid 3 Pilar Pelayanan (`components/sections/PillarsBento.tsx`)
- **Kartu 1 (Besar/Unggulan)**: *Capaian Bantuan Nyata*
  - Rincian total 5.141+ penerima SK (PIP SD/SMP/SMA, KIP Kuliah, RUTILAHU, Pelatihan Kerja).
  - Visual mini-stat & link menuju direktori lengkap.
- **Kartu 2**: *Relawan Bongsor (Kesehatan & Sosial)*
  - Layanan pendampingan rumah sakit, advokasi BPJS, dan ambulan gratis sejak 2019.
- **Kartu 3**: *Portal Aspirasi Warga*
  - Alur lapor transparan ber-Tracking ID dan tindak lanjut ke dinas terkait.

### 3.5 Overview Capaian Dapil 5 (`components/sections/DapilOverview.tsx`)
- Grid 4 kecamatan wilayah konstituen:
  1. Kecamatan Regol
  2. Kecamatan Astana Anyar
  3. Kecamatan Bojongloa Kaler
  4. Kecamatan Bojongloa Kidul
- Menampilkan ringkasan sebaran penerima bantuan yang telah terealisasi.

### 3.6 Kabar & Kegiatan Dewan (`components/sections/LatestNews.tsx`)
- Menampilkan kartu ringkas kegiatan reses, pembagian beasiswa, dan aksi advokasi terkini.

### 3.7 Emergency Hotline Banner (`components/sections/EmergencyBanner.tsx`)
- Callout berdesain kontras untuk layanan cepat darurat warga: Ambulans Gratis & Tim Respon Cepat Bongsor via WhatsApp 24 jam.

---

## 4. Aksesibilitas & Responsivitas
- Kepatuhan WCAG 2.2 Level AA.
- Minimum touch target 44x44px untuk seluruh link dan tombol mobile.
- Support `prefers-reduced-motion` untuk menonaktifkan transisi bagi pengguna dengan vestibular sensitivity.
- Mobile bottom navigation tetap dipertahankan dan diselaraskan gayanya.

---

## 5. Rencana Pengujian
1. Typecheck: `npx tsc --noEmit`
2. Test Suite: `npm run test` (Vitest)
3. Linting: `npm run lint`
4. Build Test: `npm run build`
