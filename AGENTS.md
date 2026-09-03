# BANI MANTAP - Agent Instructions & Workspace Skills

Proyek ini dilengkapi dengan **Antigravity Customization System** yang menyediakan paket keahlian (*skills*) lengkap untuk rekayasa perangkat lunak, arsitektur visual UI/UX, dan pengembangan web fullstack modern.

---

## 1. Skill Suite Overview

Semua skill tersimpan di direktori `.agents/skills/` dan dideteksi secara otomatis oleh Antigravity:

### A. Superpowers Engineering Suite
- **`using-superpowers`**: Meta-skill untuk inisialisasi disiplin kerja, pemilihan skill yang tepat, dan pelacakan tugas.
- **`brainstorming`**: Brainstorming kebutuhan pengguna dan arsitektur sebelum mulai menulis kode.
- **`writing-plans`**: Perancangan implementasi terstruktur dan granular.
- **`executing-plans`**: Eksekusi rencana secara bertahap dengan feedback loop berkelanjutan.
- **`test-driven-development`**: Siklus Red-Green-Refactor (Vitest / Playwright).
- **`systematic-debugging`**: Investigasi akar masalah (root cause) berbasis bukti dan hipotesis terarah.
- **`verification-before-completion`**: Checklist validasi menyeluruh sebelum pekerjaan dinyatakan selesai.
- **`requesting-code-review` & `receiving-code-review`**: Standar review kualitas kode.

### B. UI/UX Pro Max Suite
- **`ui-ux-pro-max`**: Design Intelligence dengan database 79 UI styles, 192 product palettes, 74 font pairings, 119 UX guidelines, dan 22 stacks.
  - **CLI Tool:** Jalankan `python ".agents/skills/ui-ux-pro-max/scripts/search.py" "<query>" [--domain <ux|color|typography|style|product|chart|gsap>] [--design-system]`
- **`design`**: Workflow perancangan antarmuka komprehensif.
- **`ui-styling`**: Pedoman Tailwind CSS, token semantik, dan responsivitas.
- **`design-system`**: Master token dan page-level overrides (lihat `design-system/bani-mantap/MASTER.md`).
- **`banner-design`**: Desain visual hero section, promo cards, dan banner interaktif.

### C. Web Development Pro Suite
- **`fullstack-nextjs-react`**: App Router Next.js 15, Server vs Client Components, Server Actions, Prisma ORM, dan Zod validation.
- **`web-performance-seo`**: Core Web Vitals (LCP, INP, CLS), metadata dinamis, OpenGraph, JSON-LD, optimasi font dan gambar.
- **`web-accessibility-a11y`**: Kepatuhan standar WCAG 2.2 Level AA, keyboard navigation, visible focus ring, ARIA landmarks, screen reader accessibility.
- **`web-animation-framer-motion`**: Micro-interactions, exit animations, layout transitions, dan `prefers-reduced-motion`.

---

## 2. Standard Workflow for Agents

1. **Memulai Fitur Baru**:
   - Periksa apakah ada kebutuhan perancangan visual. Jika ada, rujuk `design-system/bani-mantap/MASTER.md` atau gunakan `python .agents/skills/ui-ux-pro-max/scripts/search.py`.
   - Gunakan skill `brainstorming` dan `writing-plans` untuk merumuskan langkah kerja yang jelas.
2. **Pengerjaan & Implementasi**:
   - Terapkan `test-driven-development` untuk logic kritis.
   - Ikuti pedoman `fullstack-nextjs-react` (utamakan Server Components, validasi input Zod).
   - Pastikan kepatuhan aksesibilitas (`web-accessibility-a11y`) dan kehalusan animasi (`web-animation-framer-motion`).
3. **Debugging**:
   - Jika terjadi error atau regresi, aktifkan `systematic-debugging`. Selidiki penyebab utama sebelum melakukan perubahan kode.
4. **Sebelum Menyelesaikan Tugas**:
   - Jalankan `verification-before-completion` (uji coba build/lint/test, pastikan tidak ada regresi).
