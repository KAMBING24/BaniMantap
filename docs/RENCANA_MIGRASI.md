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
- [ ] Skema `Berita` (dikerjakan bersama Fase 4)
- [x] API aspirasi: **tidak ada lagi nomor lacak palsu saat DB mati** (balas 503)
- [x] `ENCRYPTION_KEY` wajib (tanpa nilai bawaan "aaaa…")
- [x] API cek NIK di server + rate limit (di memori; pindah ke Redis bila >1 server)
- [x] Impor data penerima dari hasil `extract_capaian_data.py`
- [ ] API ingest ber-token untuk skrip Python (berita, IG)

### Fase 2 — Frontend desain N8N
- [ ] Token warna/font & komponen dasar
- [ ] Beranda, Profil, Capaian (angka + peta Dapil 5), Cek NIK, Berita & Aksi (filter, modal, pemutar reel), Aspirasi (form + cek status), Relawan Bongsor

### Fase 3 — Admin
- [ ] Login; daftar aspirasi (filter, status, ekspor JSON/CSV); upload Excel; kelola berita

### Fase 4 — Pipeline Python
- [ ] `sync_berita_feeds.py` & IG Monitor kirim ke API ingest; media IG ke `public/media` (volume di VPS)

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
