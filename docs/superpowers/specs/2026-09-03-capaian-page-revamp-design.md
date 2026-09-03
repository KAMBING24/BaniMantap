# Spesifikasi Desain: Perombakan Total Halaman Capaian & Advokasi Dewan

**Tanggal:** 2026-09-03  
**Status:** Approved  
**Ruang Lingkup:** Tahap 3 — Rombak Total Halaman Capaian (`/capaian`) & Fitur Cek PIP (`/capaian/cek-pip`)

---

## 1. Latar Belakang & Tujuan
Halaman Capaian sebelumnya menyajikan ringkasan data statistik yang masih polos dan belum optimal secara visual serta interaktivitas.
Perombakan ini bertujuan untuk:
1. Menampilkan data advokasi legislatif **5.141+ Penerima SK Resmi** secara transparan, akuntabel, dan prestisius (*Emerald Prestige & Warm Gold*).
2. Menghadirkan Dashboard Analitik Visual dengan tab interaktif (Sebaran 4 Kecamatan, Demografi Gender, dan Distribusi Program).
3. Menghadirkan Smart Ward Explorer untuk pencarian dan pemfilteran real-time 23 kelurahan di Dapil 5.
4. Memperbarui form Cek PIP / SK (`/capaian/cek-pip`) dengan umpan balik visual yang elegan, informatif, dan menjamin privasi NIK warga.

---

## 2. Struktur Komponen

### 2.1 Capaian Hero Section (`components/sections/CapaianHero.tsx`)
- Latar belakang `hero-mesh-gradient` gelap dengan ambient lighting emerald.
- Badge: *Transparansi Publik · Data Resmi Berbasis SK (2024–2026)*.
- Headline & Subheadline: Ringkasan capaian advokasi dewan H. Soni Daniswara.
- Dual CTA: *Cek Status SK* & *Jelajahi Data Wilayah*.

### 2.2 4 Kartu KPI Interaktif (`components/sections/CapaianStatsGrid.tsx`)
- Total Realisasi: `5.141+` Penerima SK
- Beasiswa PIP 2025 & 2026: `3.703+` Siswa SD/SMP/SMA
- Rutilahu & Pokir Reses: `977+` Usulan
- KIP Kuliah & Ekraf/Pelatihan: `880+` Mahasiswa & Pelaku Usaha

### 2.3 Interactive Visual Analytics Dashboard (`components/charts/CapaianInteractiveCharts.tsx`)
- Tab 1: Sebaran per Kecamatan (Regol, Astana Anyar, Bojongloa Kaler, Bojongloa Kidul) dengan animasi progress bar.
- Tab 2: Demografi Gender (Laki-laki vs Perempuan) dengan rasio visual dan mini-cards.
- Tab 3: Breakdown Program (PIP Sekolah, Ekraf, Pelatihan, Rutilahu).

### 2.4 Smart Ward Explorer (`components/sections/CapaianExplorer.tsx`)
- Search bar interaktif untuk mencari kelurahan (cth: "Babakan Asih", "Cibaduyut", "Ancol").
- Filter pill kecamatan (Semua, Regol, Astana Anyar, Bojongloa Kaler, Bojongloa Kidul).
- Grid kartu kelurahan dengan jumlah penerima dan tag terverifikasi.

### 2.5 Form Cek SK & Callout Aspirasi (`components/forms/CekPIPForm.tsx` & `components/sections/CapaianCekCTA.tsx`)
- Pengecekan status SK berbasis hash nama tanpa menampilkan NIK publik.
- Hasil pencarian berdesain badge status (Terdaftar / Belum Terdaftar) dengan tombol aksi cepat tindak lanjut ke Rumah Aspirasi atau Relawan Bongsor.
