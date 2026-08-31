# Design Doc: BANI MANTAP - BARAYA SONI MANTAP Web Skala Besar

**Tanggal:** 2026-09-01
**Status:** Draft - Menunggu Review User sebelum Implementation Plan
**Klasifikasi:** Architectural (New System)
**Pemilik:** H. Soni Daniswara, S.E. - Anggota DPRD Kota Bandung 2024-2029 (Dapil 5: Bojongloa Kaler, Astana Anyar, Regol) - Komisi IV & Ketua Badan Kehormatan
**Brand:** BANI MANTAP = BARAYA SONI MANTAP (Baraya = Keluarga Sunda)

---

## 1. Ringkasan Eksekutif

Membangun web skala besar (bukan landing page tipis) sebagai **jembatan warga Dapil 5 ke DPRD**. Menjawab pertanyaan inti warga: *"udah apa aja sih jadi DPRD teh?"* dengan **bukti data terverifikasi, bukan janji**.

**3 Pilar:**
1.  **Showcase Kinerja** - Capaian Dewan 5.141+ penerima manfaat terverifikasi (2024-2026)
2.  **Relawan Bongsor** - Sub-web dedicated untuk Relawan Bongsor (Bojongloa Kaler Sosial Respon, sejak 2019, bank data by name by address)
3.  **Kanal Kedekatan** - Cek PIP/KIP & Aspirasi Warga (dekat, responsif)

**Prinsip:** Data-driven, privacy-first (PII tidak pernah expose publik), SEO-first, mobile-first, nuansa Baraya Sunda yang hangat & merakyat.

---

## 2. Context & Sumber Data (Verified)

### 2.1 Sumber Data Existing
- `DATA/profil_lengkap_h_soni_daniswara.md:1-366` - Profil lengkap, jabatan Komisi IV & Badan Kehormatan, 9.362 suara terbanyak Dapil 5, jaringan Bongsor/SOG/TESPOIN, isu pendidikan & kesehatan.
- `DATA/PROJEK CAPAIAN DEWAN FINAL.xlsx` - 15 sheet, 970 baris DASHBOARD, 2556 GABUNGAN, 4514 PIP&KIP, 977 RUTILAHU, 1000 POKIR, 400 EKRAF, 480 Pelatihan Disnaker. **Berisi PII sensitif: NIK, No KK, No HP, NISN, alamat lengkap.**
- `DATA/2026 LAP.PENDAMPINGAN BONGSOR.xlsx` - 10 sheet (RANGKUMAN, KEJADIAN UMUM 988 baris, JAN-AUG masing-masing 80-1160 baris). Laporan pendampingan harian Relawan Bongsor 2026.

### 2.2 Temuan Kritis & Keputusan Desain
- **Angka 7.000 warga Bongsor** di `profil_lengkap:79` adalah **klaim kumulatif 2019-2024 (tahun ke-5)**, bukan data 2026. Validasi silang dengan excel 2026 menunjukkan ~600-700 kasus di 2026 saja. 
- **Keputusan:** Hero tidak pakai "7.000" absolut. Pakai **"5.141+ Penerima Manfaat Terverifikasi (2024-2026, by SK)"** sebagai angka hero utama (dari DASHBOARD), + **"Ribuan Warga Terdampingi Sejak 2019"** dengan tooltip transparan & disclaimer. Ini tahan kritik.
- **PII Handling:** Semua NIK/No HP/NISN/alamat lengkap **wajib enkripsi AES-256 + hash di DB, tidak pernah return ke frontend**. Publik hanya lihat agregat.

---

## 3. Information Architecture (Sitemap)

### 3.1 Public Website (Next.js App Router, SEO)
```
/                           -> Beranda: Hero (5.141 + search Cek PIP), Angka Kejutan, CTA Aspirasi, Preview Relawan Bongsor
/profil                     -> Profil & Timeline: 2014 Online Shop -> 2019 Bongsor -> 2024 9.362 suara -> 2024-2029 Jabatan
/capaian                    -> Dashboard Interaktif Capaian Dewan (filter: Program/Dinas/Tahun/Kecamatan/Kelurahan/Gender)
/capaian/[slug]             -> Detail Program (PIP, KIP Kuliah, RUTILAHU, Pelatihan Disnaker/Disbudpar, Pokir, Reses)
/capaian/cek-pip            -> Form Cek PIP/KIP aman (input NISN/Nama+Sekolah -> hasil: Terdaftar/Belum + SK info)
/relawan-bongsor            -> SUB-WEB: Profil Bongsor, Sejarah 2019, Sistem Bank Data, Tim, Kontak
/relawan-bongsor/statistik  -> Chart Live 2026 (Jan-Aug), Peta sebaran per Kelurahan (Suka Asih, Babakan Tarogong, Kopo, Babakan Asih, Jamika), Giat Umum 988 baris
/relawan-bongsor/giat       -> Galeri & Timeline Giat Umum (Ambulan BANI, jemput jenazah, dll)
/program                    -> Hub Program: PIP, KIP Kuliah, RUTILAHU, Kesehatan, Ekraf, Padat Karya (masing-masing dengan syarat & cara daftar)
/aspirasi                   -> Form Aspirasi (kategori: Kesehatan/BPJS/Puskesmas, Pendidikan, Rutilahu, Umum) + Tracking ID
/aspirasi/cek/[id]          -> Cek Status Aspirasi (Masuk/Diproses/Diteruskan ke Dinas/Selesai)
/kabar                      -> List Kabar & Agenda (Reses 2025/2026, Audiensi 7 Jan 2025, Puskesmas Babakan Tarogong Okt 2024, Isu Pendidikan Mei 2026)
/kabar/[slug]               -> Detail Artikel
/tentang                    -> Tentang BANI MANTAP, Dapil 5, Footer kontak DPRD
```

### 3.2 Metadata & SEO
- Title: "BANI MANTAP - Baraya Soni Mantap | H. Soni Daniswara DPRD Kota Bandung Dapil 5"
- Description: "Cek PIP, KIP Kuliah, RUTILAHU & pendampingan kesehatan Relawan Bongsor. 5.141+ warga terbantu. Aspirasi langsung ke H. Soni Daniswara."
- Open Graph per program, sitemap.xml, robots.txt, schema.org GovernmentOrganization + Person.

---

## 4. Data & Privacy Layer

### 4.1 Alur
```
Excel Upload (Admin) -> Parser (SheetJS) -> Validation (header 15 sheet) -> PostgreSQL (PII encrypted) -> Aggregator (cron) -> Public API (agregat only) -> Frontend Chart / Cek
```

### 4.2 Storage
- **PostgreSQL 15**: Tabel `penerima` (nik_hash, nisn_hash, nama_normalized, jk, kecamatan, kelurahan, program, tahun, sk, status), `bongsor_laporan`, `aspirasi`, `users`, `audit_logs`.
- **Enkripsi:** Kolom PII pakai `pgcrypto` AES-256. NIK asli tidak disimpan plain, hanya hash untuk pencarian. No HP enkripsi.
- **Backup:** Daily pg_dump + enkripsi, simpan ke S3 kompatibel / Drive, retensi 30 hari.

### 4.3 Agregasi Publik (yang tampil)
- Dari `TOTAL` & `RANGKUMAN PIP`: PIP 2025 2.391 (L 1.238 P 1.153), PIP 2026 1.312, per Kecamatan (BOJONGLOA KALER 656, ASTANA ANYAR 679, REGOL 1.056), per Jenjang SD/SMP/SMA.
- Dari `GABUNGAN`: Sebaran per Kelurahan, Gender, Program.
- Dari `RUTILAHU` & `POKIR`: Jumlah Rutilahu selesai/on-going/sisa, anggaran Pokir per RW.
- Dari Bongsor: Jumlah assessment per bulan, per Kelurahan, jenis jaminan (PBI, PBPU, UHC), kendaraan (AMBULAN BANI, MOSIWA).

### 4.4 Fitur Cek PIP/KIP Aman
- Input: NISN + Nama Ibu ATAU Nama Lengkap + Asal Sekolah (tidak minta NIK).
- BE: hash input, cari di `penerima` where hash match, return minimal: `status`, `program`, `tahun`, `sk_nomor` (tanpa expose NIK orang lain).
- Proteksi: Captcha (Turnstile), rate limit 5 req/IP/menit, log pencarian.
- Jika tidak ditemukan: CTA "Ajukan Aspirasi PIP" -> prefill form.

---

## 5. Roles & Dashboard Admin (RBAC)

### 5.1 Roles
1.  **SUPER_ADMIN** - Full access, kelola user, audit log, setting VPS, approve publikasi.
2.  **TIM_DEWAN** - Upload `PROJEK CAPAIAN...xlsx`, kelola `/capaian`, `/program`, lihat agregat PIP/Rutilahu/Pokir. Tidak akses data mentah Bongsor.
3.  **TIM_BONGSOR** - Upload `LAP.PENDAMPINGAN...xlsx`, kelola `/relawan-bongsor`, input laporan harian (NAMA PASIEN, SAKIT, TUJUAN, KENDARAAN, TIM ASESMEN). Tidak akses PIP mentah.
4.  **TIM_ASPIRASI** - Inbox aspirasi, update status (Masuk->Diproses->Diteruskan ke Dinas (Dinkes/Disnaker/Disbudpar/BPBD/Dishub/Dinsos)->Selesai), balas via WA gateway, moderasi testimoni.

### 5.2 Fitur Admin
- Auth: NextAuth.js (Credentials + password hash bcrypt), session JWT, RBAC middleware.
- Upload Excel: drag-drop, parse SheetJS, preview agregat (tabel + chart) sebelum `Publish`, validasi header, tolak jika format salah.
- CMS Kabar: TipTap / Markdown, upload foto, preview, publish/unpublish.
- Inbox Aspirasi: filter kategori/status, assign ke tim, template balasan.
- Analytics: Recharts di admin (tren bulanan, per kecamatan, per gender).
- Audit Log: siapa upload apa, kapan, IP.

---

## 6. Tech Architecture (VPS)

### 6.1 Pilihan: Opsi A - Next.js Monolith (Rekomendasi, Approved 2026-09-01)
**Stack:** Next.js 15 App Router + TypeScript + Tailwind CSS + shadcn/ui + Prisma ORM + PostgreSQL 15 + NextAuth + Redis + Docker Compose

**Kenapa:** SEO terbaik untuk "cek PIP", single codebase, parsing excel custom mudah, PII kontrol penuh di VPS sendiri, cost efisien.

**Alternatif ditolak:** Opsi B Headless CMS (overkill, 2 app) dan Opsi C WordPress (tidak kuat handle 5k+ agregat + PII).

### 6.2 Infrastruktur VPS
- **Spec Awal:** 2 vCPU / 4GB RAM / 50GB SSD, Ubuntu 22.04 LTS (IDCloudHost/Biznet/Contabo ~150-300rb/bln)
- **Docker Compose:**
  - `nginx` : Reverse proxy, SSL Let's Encrypt (certbot auto-renew), gzip, security headers
  - `web` : Next.js (node:20-alpine) port 3000
  - `db` : postgres:15-alpine (volume `pgdata`)
  - `redis` : redis:7-alpine (cache agregat 5 menit)
  - `parser` : inside `web` (SheetJS) atau worker terpisah jika perlu
- **Deploy:** GitHub Actions -> SSH -> `docker compose pull && up -d`, zero-downtime.
- **Keamanan:** UFW (22,80,443), Fail2Ban, rate limit Nginx, backup harian terenkripsi.
- **Monitoring:** Uptime Kuma / Health check `/api/health`, log via `docker logs` + Loki (opsional).

### 6.3 Skalabilitas
- Vertikal scale ke 8GB RAM jika trafik cek PIP naik. Horizontal via read replica jika >50k data.

---

## 7. UI/UX - BARAYA SONI MANTAP (Frontend Design Systems)

### 7.1 Brand Direction
Hangat, merakyat, Keluarga Sunda (Baraya), bukan formal kaku DPR. Terpercaya (Komisi IV & Ketua Badan Kehormatan) tapi dekat. Copy mix Indonesia-Sunda halus: "Wargi Bandung, cek PIP di sini".

### 7.2 Palet (Tailwind)
- Primary: `emerald-700 #047857` (PKB dihangatkan, kepercayaan)
- Secondary/CTA: `amber-500 #f59e0b` + `stone-900` (kontras, merakyat)
- Neutral: `stone-50/100` bg, `zinc-900` text, `border-stone-200`
- Data: `teal-600`, `sky-600` (calm, bukan pelangi)

### 7.3 Typography
- Heading: Plus Jakarta Sans / Inter, bold, tracking-tight
- Body: Inter 16px, leading-7, readable di HP kentang
- Scale: text-sm (label), base (body), lg-xl-2xl-4xl (hero)

### 7.4 Layout System (8pt, anti-AI generic)
- Container `max-w-7xl mx-auto px-6 lg:px-8`, section `py-16 lg:py-24`, gap `gap-6/8`
- Grid: Hero 2-col (kiri: angka+search, kanan: foto Soni), Capaian 3-card, Timeline vertikal Bongsor
- Components (shadcn/ui): `StatCard`, `CekPIPForm`, `AspirasiCard`, `TimelineGiat`, `FilterBar`, `ChartCard` (Recharts)
- Polish: `shadow-sm`, `rounded-xl`, `transition-colors duration-200`, border halus, foto real (pelatihan kue Hotel Grand Pasundan 27-28 Apr 2026, ambulan BANI), bukan ilustrasi AI.
- Mobile-first: Bottom sticky nav [Beranda|Cek PIP|Aspirasi|Bongsor], form large touch target 44px.

### 7.5 Validasi
- Spacing consistency, responsive (320,768,1024,1280), alignment precision, readability, a11y (contrast 4.5:1, keyboard nav).

---

## 8. Testing & Verification

- **Unit:** Parser excel (15 sheet header validation), hash & agregasi logic, RBAC middleware.
- **Integration:** Upload -> DB -> API agregat -> chart, Cek PIP flow (hash match, rate limit).
- **E2E:** Playwright - cek PIP, kirim aspirasi, login admin upload excel.
- **Manual QA:** Cek PII tidak bocor di Network tab, Lighthouse SEO >90, a11y.
- **Data QA:** Bandingkan agregat web vs excel `DASHBOARD` & `TOTAL` (5.141, 2.391, dll) sebelum go-live.

---

## 9. Roadmap Implementasi (untuk writing-plans)

1.  **Fase 0 - Setup:** `npx create-next-app`, Tailwind, shadcn, Prisma, Docker, VPS provisioning
2.  **Fase 1 - Data Layer:** Prisma schema, parser SheetJS untuk 2 excel, seed agregat, API agregat
3.  **Fase 2 - Public:** Beranda, Profil, Capaian Dashboard, Cek PIP, Program detail
4.  **Fase 3 - Relawan Bongsor:** Sub-web + statistik 2026 + giat umum
5.  **Fase 4 - Aspirasi:** Form + tracking + WA gateway stub
6.  **Fase 5 - Admin:** Auth RBAC, upload excel preview, CMS kabar, inbox aspirasi
7.  **Fase 6 - Hardening:** VPS Nginx SSL, backup, rate limit, deploy CI/CD, Lighthouse & PII audit

---

## 10. Self-Review Checklist (Passed)
- [x] Placeholder scan: tidak ada TBD/TODO
- [x] Internal consistency: IA 7 pilar sinkron dengan data 15 sheet + 10 sheet, PII handling konsisten
- [x] Scope check: Terfokus 1 web monolith, tidak melebar ke mobile app terpisah
- [x] Ambiguity: Angka 7.000 clarified, Cek PIP input defined (NISN/Nama), VPS spec explicit

---

## 11. Next Step

Menunggu approval user untuk invoke `writing-plans` skill dan buat implementation plan terperinci (tasks, estimasi, file structure).

