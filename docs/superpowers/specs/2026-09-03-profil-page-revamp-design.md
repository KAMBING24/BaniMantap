# Spesifikasi Desain: Perombakan Total Halaman Profil H. Soni Daniswara

**Tanggal:** 2026-09-03  
**Status:** Approved  
**Ruang Lingkup:** Tahap 2 — Rombak Total Halaman Profil (`/profil`)

---

## 1. Latar Belakang & Tujuan
Halaman Profil saat ini hanya menampilkan daftar teks biodata dan linimasa sederhana.
Perombakan ini bertujuan untuk:
1. Menyajikan profil kepemimpinan **H. Soni Daniswara, S.E.** secara berwibawa, komprehensif, dan elegan sesuai standar visual *Emerald Prestige & Warm Gold*.
2. Memperjelas peran ganda beliau sebagai **Ketua Badan Kehormatan** dan **Anggota Komisi IV DPRD Kota Bandung (2024–2029)** dari Fraksi PKB Dapil 5.
3. Menghadirkan linimasa interaktif (2014–2026) dari masa wirausaha kerakyatan, pendirian Relawan Bongsor, organisasi TESPOIN, hingga perolehan 9.362 suara sah terbanyak di dapil.
4. Menegaskan 4 nilai pengabdian BANI MANTAP dan kanal komunikasi langsung Rumah Aspirasi.

---

## 2. Struktur Komponen

### 2.1 Profile Hero Section (`components/sections/ProfileHero.tsx`)
- Visual H. Soni Daniswara dengan framing arch prestisius, linear gradient mask, dan ambient emerald aura.
- Headline `H. Soni Daniswara, S.E.` dengan badge partai PKB dan nomor urut.
- Jabatan Resmi: Ketua Badan Kehormatan · Komisi IV DPRD Kota Bandung.
- Visi Pengabdian & counter rekam jejak (9.362 Suara, 4 Kecamatan, 2019 Awal Relawan Bongsor).

### 2.2 Bento Biodata & Amanah Legislatif (`components/sections/ProfileBioBento.tsx`)
- Kartu 1: Biodata & Riwayat Pendidikan (Sarjana Ekonomi).
- Kartu 2: Wilayah Amanah Dapil 5 (Regol, Astana Anyar, Bojongloa Kaler, Bojongloa Kidul).
- Kartu 3: Tupoksi Komisi IV (Pendidikan, Kesehatan, Kesejahteraan, Ketenagakerjaan) & Badan Kehormatan (Integritas, Kode Etik, Martabat DPRD).

### 2.3 4 Nilai Pengabdian BANI MANTAP (`components/sections/ProfileValues.tsx`)
- 1. *Transparansi Tanpa Pamrih*
- 2. *Advokasi Kesehatan Kerakyatan (Bongsor)*
- 3. *Kawal Masa Depan Pendidikan (PIP/KIP)*
- 4. *Hadir di Tengah Warga (Aspirasi)*

### 2.4 Interactive Visual Timeline (`components/sections/ProfileTimeline.tsx`)
- Linimasa berdesain kartu modern dengan badge tahun aksen emas:
  - 2014–2022: Enterpreneur & Penggerak UMKM Online
  - 2019: Inisiasi Gerakan Sosial Relawan Bongsor (Advokasi RS & Ambulans)
  - 2019–sekarang: Pengurus Pusat TESPOIN (Waketum Indonesia & Pembina Jabar)
  - Feb 2024: Mandat Rakyat — 9.362 Suara Sah Terbanyak di Dapil 5
  - Sep 2024: Pelantikan DPRD & Penetapan Ketua Badan Kehormatan
  - 2025–2026: Advokasi Strategis BPJS, Mobile JKN Lansia, Revitalisasi Sekolah

### 2.5 Profile CTA / Rumah Aspirasi (`components/sections/ProfileCTA.tsx`)
- Akses saluran komunikasi dan jadwal audiensi warga.
