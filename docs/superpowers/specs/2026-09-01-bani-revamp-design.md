# BANI MANTAP — Full Revamp Design (Approach A)

**Date:** 2026-09-01
**Approach:** A — Design-System Lock + Data Relevan
**Stack:** Next 15 (App Router), Tailwind 3.4, Prisma 6.5, PostgreSQL, Framer Motion, xlsx, next-auth beta
**Design System Base:** ui-ux-pro-max `Accessible & Ethical` + `Hero + Features + CTA` adapted to emerald brand
**Status:** Awaiting approval before `writing-plans`

---

## 1. Problem Statement

**Feedback warga/owner:**
1. **Style tidak konsisten** — `app/globals.css:6-15` token emerald 160/84% + secondary amber 38/92% tidak dipakai konsisten; `components/sections/HeroLando.tsx:10-17` watermark 18vw + stroke `rgba(255,255,255,0.06)` + gradient blur 120px terasa racing/editorial tidak formal untuk DPRD; `components/layout/Header.tsx:28-45` dual-mode (home gelap vs inner putih) bikin nav membingungkan; semua inner page pakai template sama `Container.tsx:7` + `PageHeader` + `rounded-2xl border` tanpa hierarki.
2. **Data tidak relevan** — `lib/agregator.ts:73-119` `getAgregat()` return `byKecamatan/byKelurahan/byProgram/byGender` angka mentah; `app/(public)/capaian/page.tsx` render list mentah; `app/(public)/relawan-bongsor/statistik/page.tsx` render `byBulan` numeric slice — warga tidak peduli `byKelurahan["BABAKAN ASIH"]=1200`, warga peduli "apakah nama saya terdaftar?", "bagaimana cara dapat RUTILAHU?", "kontak Bongsor?".
3. **Banyak belum implement** — `components/forms/CekPIPForm.tsx:15` fetch `/api/cek-pip` sudah ada tapi tanpa feedback relevansi (cuma found/not found); `components/forms/AspirasiForm.tsx:30` trackingId tidak ada timeline status; `app/(public)/aspirasi/cek/[id]/page.tsx` missing (route error di listing); `app/(admin)/upload/page.tsx` belum sambung ke `lib/excel-parser.ts`; `components/charts/CapaianChart.tsx` generic, tidak contextual.

---

## 2. Goals & Non-Goals

**Goals:**
- Lock design token tunggal, hilangkan racing, unified layout rhythm
- Ubah dashboard agregat menjadi user-centric (cek, cari, hubungi) — angka agregat jadi secondary
- Sambungkan alur yang putus: cek-pip hash search, aspirasi CRUD + timeline, admin upload xlsx, cek aspirasi by trackingId
- Memenuhi `ui-ux-pro-max` checklist: contrast 4.5:1, 44px touch, no emoji, cursor-pointer, reduced-motion

**Non-Goals:**
- Ganti IA total (route tetap, Approach C ditolak)
- Ganti DB schema besar (hanya tambah index/status log jika perlu)
- Rebrand total (tetap BANI MANTAP emerald, bukan navy penuh — adaptasi `MASTER.md` Primary `#0F172A` → emerald)

**Success criteria:**
- Lighthouse accessibility ≥95, CLS <0.1, no horizontal scroll 375px
- Warga dapat menyelesaikan 3 job dalam <3 klik: Cek PIP (input nama → hasil), Butuh Bongsor (lihat statistik → hubungi), Sampaikan aspirasi (kirim → dapat trackingId → cek status)

---

## 3. Architecture Overview

```
app/(public)/
  page.tsx              -> Hero (formal) + 3 pillars user-centric
  profil/page.tsx       -> biodata + timeline (locked rhythm)
  capaian/page.tsx      -> NEW: hero stat + Cek PIP CTA + ringkasan per-tahun + filter kelurahan
  capaian/cek-pip/page.tsx -> Form + ResultCard (found/not-found + next action)
  relawan-bongsor/page.tsx -> 3 cards (bank data, 988 giat, ambulan) + CTA statistik/giat
  relawan-bongsor/statistik/page.tsx -> NEW: monthly sparkline + per-kelurahan list + CTA kontak
  aspirasi/page.tsx     -> Form
  aspirasi/cek/[id]/page.tsx -> NEW: timeline status (Masuk→Diproses→Diteruskan→Selesai)
  kabar/program         -> lock rhythm, no Racing
app/(admin)/ + api/*    -> existing + fix upload
lib/agregator.ts, excel-parser.ts, crypto.ts, prisma.ts, rate-limit.ts
components/layout|ui|sections|forms|charts -> tokenized
design-system/bani-mantap/MASTER.md -> source of truth
```

**Isolation:** Each page is server component that calls `getAgregat()` / `getBongsorAgregat()` (cached 60s). Forms are client islands (`"use client"`) isolated via `fetch` to `api/*`. No client waterfalls.

---

## 4. Design System — Locked Tokens (ui-ux-pro-max adapted)

**Persisted base:** `design-system/bani-mantap/MASTER.md` (`Accessible & Ethical` + `Minimal Single Column`). Override primary to keep brand equity:

| Role | Before (`globals.css:9-12`) | After (locked) | Reason |
|------|-----------------------------|----------------|--------|
| `--primary` | `160 84% 25%` (emerald-700) | `160 84% 24%` `#047857` | keep brand, ensure 4.5:1 on white |
| `--primary-foreground` | `0 0% 100%` | `#FFF` | unchanged |
| `--secondary` | `38 92% 50%` amber | `240 6% 10%` zinc-900 for text | amber hanya CTA accent, bukan secondary |
| `--secondary-foreground` | `20 6% 10%` | `#FFF` | — |
| `--accent/CTA` | (tidak ada) | `#D97706` amber-600 | CTA kontras dari primary, per `ui-ux-pro-max` Trust blue+orange adaptasi → emerald+amber |
| `--background` | `20 6% 97%` | `#F8FAFC` slate-50 | dari MASTER, lebih netral |
| `--foreground` | `240 6% 10%` | `#020617` slate-950 | MASTER |
| `--border` | `20 6% 90%` | `#E2E8F0` slate-200 | MASTER |
| `--radius` | `0.75rem` | `0.75rem` | keep |

**Typography:** `Atkinson Hyperlegible` headings + `Plus Jakarta Sans` body (MASTER suggests Atkinson/Atkinson; we keep Inter fallback but set `html { font-family: "Atkinson Hyperlegible", "Plus Jakarta Sans", Inter, system-ui }` via `globals.css:24`). Base 16px, line-height 1.5, text <12px forbidden (check `HeroLando.tsx:24` 11px → naik 12px).

**Shadows:** `--shadow-sm/md/lg` dari MASTER, no `blur-[120px]` decorative.

**Effects:** `focus-visible:ring 3px`, 200-250ms transitions, `prefers-reduced-motion: no parallax`, 44x44 touch, SVG Lucide only.

**Layout tokens:** `--space-*` & `--shadow-*` dari MASTER, `Container.tsx:9` `max-w-6xl px-5 sm:px-6 lg:px-8` tetap, `Section` dark mode `bg-stone-950` → `bg-slate-950` biar sync.

---

## 5. Component Changes (by file)

### 5.1 `app/globals.css:5-26`
- Replace `:root` dengan tabel di atas, tambah `--accent` dan `--accent-foreground`, tambah `*:focus-visible` ring, add `@media (prefers-reduced-motion: reduce) { * { animation:none } }`.

### 5.2 `components/sections/HeroLando.tsx:6-91` (rename → `Hero.tsx` formal)
- Hapus watermark `SONI/MANTAP` 18vw `HeroLando.tsx:10-17`, hapus `bg-gradient-to-b` + `blur-[120px]` `18-21`
- New: `bg-slate-950 text-white`, left column headline + sub + stats `total/9362/2019`, right column foto `soni-hero.png` `h-[520px] object-contain` with `rounded-2xl` no cutout overlap, `motion` hanya fade/slide 250ms respect reduced-motion.
- Keep `total` prop dari `getAgregat().total`.

### 5.3 `components/layout/Header.tsx:6-73` & `Footer.tsx` & `Container.tsx`
- Header: hapus `onHome` dual-mode `Header.tsx:34-38`, single token `bg-white/90 border-slate-200`, nav pills `rounded-full` keep but active `bg-emerald-700 text-white`.
- Container: keep API, add `Section` dark prop sync slate.
- Footer: keep, ganti `border-stone`→`border-slate`.

### 5.4 `app/(public)/page.tsx:27-58`
- Keep pillars but gap `gap-px bg-stone-200` → `gap-4 bg-transparent`, card `rounded-2xl border border-slate-200` individual, hover `hover:border-emerald-200`.

### 5.5 `app/(public)/capaian/page.tsx` (RELEVANCE FIX)
- **Before:** render `byProgram` + `byKecamatan` list mentah.
- **After:** 
  - Header: `total` + `stats.pip2025/2026` + CTA `Cek PIP kamu`
  - Section 1: `CapaianChart` contextual (per tahun bar, bukan dump)
  - Section 2: Two cards — Per program (PIP 3703, RUTILAHU 977, Ekraf 400) with short desc relevance ("Cek via nama, bukan NIK publik") + Per kelurahan with filter input (client island) to find kelurahan, not full dump.

### 5.6 `app/(public)/capaian/cek-pip/page.tsx` + `components/forms/CekPIPForm.tsx:6-62` + `app/api/cek-pip/route.ts:6-20`
- Form: labels visible (`Nama lengkap`, `Asal sekolah`), helper text "Nama sesuai SK, tanpa NIK", error near field, rate limit 5/min message user-friendly.
- ResultCard: Found → `program + skNomor + tahun` + CTA "Butuh bantuan? Hubungi Bongsor / Kirim aspirasi". Not found → amber card + 2 CTAs "Kirim aspirasi" + "Cek ejaan".
- API: keep hash `normalizeName`, add sekolah optional filter, keep 429.

### 5.7 `app/(public)/aspirasi/page.tsx` + `components/forms/AspirasiForm.tsx` + NEW `app/(public)/aspirasi/cek/[id]/page.tsx`
- Form: add visible labels, `select` kategori, textarea 120 char min, encrypt kontak per `lib/crypto.ts`.
- Tracking timeline page: `GET /api/aspirasi?trackingId=` → render 4 step `Masuk → Diproses → Diteruskan → Selesai` with `status` from `prisma/aspirasi.status`. Missing route currently — create file.

### 5.8 `app/(public)/relawan-bongsor/statistik/page.tsx:8-56`
- Replace `byBulan` numeric `"01":116` → sparkline (recharts Line) Jan–Agus, keep `byKelurahan` but add CTA `Butuh ambulan? Hubungi` (tel/WA placeholder), keep `total` 988 logic.

### 5.9 `components/ui/button.tsx:6-18` `components/ui/input.tsx` `card.tsx` `badge.tsx`
- Lock `buttonVariants` `rounded-full` keep, ensure `cursor-pointer`, `focus-visible:ring`, `disabled:opacity-50`. Input `h-11 rounded-xl` keep but border `slate-200` focus `ring-emerald-600`.

### 5.10 `app/(admin)/*` `app/api/upload/route.ts` `lib/excel-parser.ts`
- Wire `upload/page.tsx` file input xlsx → `POST /api/upload` → `parseCapaianExcel/parseBongsorExcel` → `prisma.penerima/bongsorLaporan` upsert (hash NIK). Show preview count before commit.

---

## 6. Data Flow

```
[DATA/*.xlsx] --(admin upload)--> /api/upload --parse--> prisma.penerima/bongsorLaporan
                                              |
                                       getAgregat()/getBongsorAgregat() (lib/agregator.ts:73-160) --cache 60s--> server pages
                                              |
User: Cek PIP -> CekPIPForm --POST /api/cek-pip (normalizeName, hash)--> prisma.penerima.findFirst
User: Aspirasi -> AspirasiForm --POST /api/aspirasi (encrypt, trackingId)--> prisma.aspirasi.create --> GET /aspirasi/cek/[id]
```

- Excel fallback when `prisma` empty: `getRealCapaianFromExcel()` `agregator.ts:26-50` reads `GABUNGAN` sheet; keep as fallback but prefer DB after upload.
- No NIK/NISN exposed to client; only `namaNormalized` hash match, `skNomor` + `program` returned.

---

## 7. Error Handling

- `/api/cek-pip`: 429 rate-limit, 400 validation (`lib/validations.ts: cekPIPSchema`), 200 `{found:false}` not 404, DB offline fallback `{found:false, note:"DB offline"}`.
- `/api/aspirasi`: POST 400 validation, GET 404 `Tidak ditemukan`, encrypt fail → 500 logged not leaked, DB offline mock `trackingId`.
- Excel upload: validate MIME `application/vnd.openxmlformats`, size 10MB, `xlsx` parse try/catch → toast `File rusak, cek sheet GABUNGAN`.
- Pages: `getAgregat()` try/catch fallback 5141 total hard-coded `agregator.ts:111-117` — never throw to UI.
- Forms: `useState` error near field, `aria-describedby`, `aria-invalid`.

---

## 8. Testing

- **Existing:** `vitest run` (check `tests/`), `next build`, `next lint`
- **New:**
  - `vitest`: `lib/agregator.test.ts` (aggregateByKecamatan/Kelurahan), `lib/crypto.test.ts` (hash/encrypt roundtrip), `lib/excel-parser.test.ts` (parse mock buffer)
  - `playwright`: `tests/cek-pip.spec.ts` (submit found/not-found/429), `tests/aspirasi-flow.spec.ts` (create → cek trackingId timeline), `tests/home.spec.ts` (hero no watermark, CTA visible 375/768/1440)
- Accessibility: manual check `axe` contrast, keyboard nav, screen reader label.

---

## 9. Risks & Mitigations

- Risk: Mengganti HeroLando watermark merusak branding familiar → Mitigasi: simpan foto `soni-hero.png`, keep stats 5141/9362/2019.
- Risk: Aspirasi encrypt key rotation → Mitigasi: `lib/crypto.ts` key dari env, doc rotation steps.
- Risk: Excel schema drift (sheet name berubah) → Mitigasi: parser `lib/excel-parser.ts:28-30` fallback to `GABUNGAN` else `TOTAL`, log warning.

---

## 10. Out of Scope (deferred)

- IA rebuild (Approach C) — route tetap
- Dashboard admin analytics kompleks (hanya upload + list aspirasi)
- Dark mode full (only light per MASTER, dark for hero only)

---

## 11. Spec Self-Review

- Placeholders: none (all file paths, token hex, program counts concrete)
- Contradictions: Header single-mode reconciles with `PublicLayout` bg-slate-50; accrual stats 5141 matches `excel-parser.ts:49`
- Scope: single revamp plan, decomposed into 5 phases (see plan)
- Ambiguity: "relevan" defined as user-centric job completion (cek/cari/hubungi) not raw dump

---

**Next:** `writing-plans` skill to produce `docs/superpowers/plans/2026-09-01-bani-revamp-plan.md` with phases & tasks, then implementation per TDD.
