# Rencana Migrasi: Web Statis N8N → Next.js (server + database)

Branch: `migrasi/n8n-ke-next` (worktree `H:\Coding\WEB\BANI-MANTAP-migrasi`)
Sumber konten & desain: `H:\N8N\WEB BANI MANTAP\web` (versi terbaru, desain gelap + neon)
Target jalan: **komputer ini dulu** (Docker Desktop: Postgres + Redis), lalu **VPS** (docker-compose yang sudah ada).

## Keputusan
| Topik | Keputusan |
| :--- | :--- |
| Kerangka | Next.js (proyek ini) + PostgreSQL (Prisma) |
| Desain | Desain web N8N (gelap, aksen neon `#00ff87`, font Anton / Inter / Space Mono) |
| Aspirasi | Form → API → database (bukan WhatsApp). Admin bisa lihat, ubah status, **ekspor JSON/CSV** |
| Cek NIK | Dicari **di server**. Data penerima tidak lagi bisa diunduh publik (dulu `web/data/pip_*.json`) |
| Hosting | Lokal dulu, VPS nanti (Dockerfile + docker-compose + nginx sudah tersedia) |

## Tahapan
### Fase 0 — Persiapan
- [x] Worktree + branch terpisah (perubahan di folder utama tidak disentuh)
- [x] Keluarkan `DATA/*.xlsx` (data warga) dari git; tambah ke `.gitignore`
- [x] Postgres lokal (`npm run db:dev`, tanpa Docker; Docker Desktop di PC ini rusak: WSL tanpa distro)

### Fase 1 — Backend & data
- [x] Skema: `Aspirasi` (+wilayah, catatan admin, riwayat status), `DataBantuan` (token NIK PBKDF2 + kolom tampilan)
- [x] Skema `Berita` (Fase 4)
- [x] API aspirasi: **tidak ada lagi nomor lacak palsu saat DB mati** (balas 503)
- [x] `ENCRYPTION_KEY` wajib (tanpa nilai bawaan "aaaa…")
- [x] API cek NIK di server + rate limit (di memori; pindah ke Redis bila >1 server)
- [x] Impor data penerima dari hasil `extract_capaian_data.py`
- [x] API ingest ber-token untuk skrip Python (berita, media)

### Fase 2 — Frontend desain N8N
- [x] Token warna/font (next/font), CSS N8N di `app/(public)/n8n.css`, NavBar + tema + footer
- [x] Beranda, Profil, Capaian (filter program + peta MapLibre asli), Cek NIK (API server), Berita & Aksi (filter, modal, pemutar reel), Aspirasi (form ke DB + cek status)
- [x] Rute lama dialihkan: /kabar→/berita, /capaian/cek-pip→/cek-nik, /program & /relawan-bongsor→/capaian
- [x] Keamanan: header keamanan, hapus `serverActions allowedOrigins:*`, hapus `/api/cek-pip` (cari berdasarkan nama), kunci sementara `/admin` & `/api/upload` (Basic Auth, terkunci bila belum disetel)
- [ ] Halaman Relawan Bongsor (statistik/giat) versi desain N8N — halaman lama dihapus, ada di riwayat git
- [ ] Peta belum terverifikasi di browser panel pengembangan (web N8N asli juga tidak memuat peta di sana) — cek di Chrome biasa

### Fase 3 — Admin
- [x] Login NextAuth (email + sandi bcrypt, sesi JWT 8 jam, batas 5 percobaan/15 menit per email)
- [x] Akun bawaan bersandi `banimantap123` di seed DIHAPUS; akun dibuat lewat `npm run admin:buat`
- [x] Kotak masuk aspirasi: cari, filter status/kategori, halaman, detail (WA terbuka + tautan), ubah status + catatan, riwayat
- [x] Ekspor JSON / CSV (aman formula Excel), sesuai filter
- [x] Peran: SUPER_ADMIN & TIM_ASPIRASI ubah; TIM_DEWAN lihat; upload: SUPER_ADMIN/TIM_DEWAN/TIM_BONGSOR
- [x] Kelola berita: sembunyikan/tampilkan (tetap tersembunyi walau pipeline kirim ulang)

### Fase 4 — Pipeline Python
- [x] `push_ke_web.py` (proyek N8N) dipanggil otomatis di akhir `sync_berita_feeds.sync_all()` → juga setiap kiriman userscript/IG Monitor
- [x] Hemat: hanya media baru/berubah yang diunggah (`/api/ingest/manifest`); id berita stabil (IG-shortcode / hash link)
- [x] Media disimpan di `MEDIA_DIR` (bukan `public/`), disajikan `/media/*` dengan dukungan Range (video bisa digeser)
- [x] Keamanan: token `INGEST_TOKEN` (waktu-konstan), path aman, cek isi file (bukan sekadar ekstensi), daftar berita kosong ditolak
- [x] Gambar sumber rusak (mis. DPRD `image_default` 404) → kartu gambar otomatis

### Fase 5 — Uji & rilis
- [ ] Unit (vitest) + e2e (playwright); dokumen; panduan VPS

## Catatan keamanan
- Repo **tanpa remote** (belum pernah di-push). Riwayat git lama masih berisi `DATA/*.xlsx`: **bersihkan riwayat atau mulai repo baru sebelum push ke GitHub/VPS.**

## Menjalankan di komputer ini
```
npm run db:dev      # jendela 1: Postgres lokal (biarkan terbuka)
npx prisma db push  # sekali / setiap skema berubah
npm run db:import   # isi data penerima dari H:\N8N\WEB BANI MANTAP\web\data
npm run dev         # jendela 2: web di http://localhost:3000
```

## Admin
```
npm run admin:buat -- email@contoh.id "Nama Lengkap" SUPER_ADMIN   # sandi diketik, min. 12 karakter, huruf+angka
```
Masuk di `/admin/login`. Peran: `SUPER_ADMIN`, `TIM_ASPIRASI` (kelola aspirasi), `TIM_DEWAN` (lihat + upload), `TIM_BONGSOR` (upload).
Wajib di `.env`: `AUTH_SECRET` (atau `NEXTAUTH_SECRET`) acak, `ENCRYPTION_KEY` 64 hex. Di VPS set `NEXTAUTH_URL`/`AUTH_URL` ke alamat web.

## Pipeline berita (PC → web)
1. Di web: isi `INGEST_TOKEN` (min. 32 karakter acak) dan `MEDIA_DIR` di `.env`.
2. Di PC (proyek N8N): buat `scripts\.web_push.json` → `{"url": "https://alamat-web", "token": "<INGEST_TOKEN>"}` (rahasia, tidak ikut git).
3. Selesai: setiap sinkron berita / kiriman userscript otomatis mengirim ke web. Manual: `python scripts\push_ke_web.py`.
