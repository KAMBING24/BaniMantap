# Rombak Halaman Profil BANI MANTAP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Merombak halaman profil `/profil` menjadi representasi profil kepemimpinan H. Soni Daniswara, S.E. yang berwibawa, elegan, komprehensif, dan interaktif sesuai standar visual Emerald Prestige & Warm Gold.

**Architecture:** Membangun sub-komponen terisolasi (`ProfileHero`, `ProfileBioBento`, `ProfileValues`, `ProfileTimeline`, `ProfileCTA`) dan merakitnya di Server Component `app/(public)/profil/page.tsx`.

**Tech Stack:** Next.js 15, React 19, Tailwind CSS 3.4, Framer Motion 11, Lucide React, Vitest 3, TypeScript 5.

**Spec:** `docs/superpowers/specs/2026-09-03-profil-page-revamp-design.md`

## Global Constraints
- Primary: `#047857` (Emerald 700) & `#065F46` (Emerald 800)
- Hero dark surface: `#022C22` / `#064E3B`
- Accent: `#D97706` (Amber Gold 600) & `#F59E0B` (Amber 500)
- Typography: Plus Jakarta Sans (headings) & Inter (body/data)
- WCAG AA: Minimum contrast 4.5:1 untuk teks normal, focus rings visible
- Touch targets: Minimum 44x44px untuk semua elemen interaktif

---

### Task 1: Komponen ProfileHero Section

**Files:**
- Create: `components/sections/ProfileHero.tsx`
- Create: `tests/components/ProfileHero.test.ts`

**Interfaces:**
- Produces: `<ProfileHero />` component

- [ ] **Step 1: Write test in `tests/components/ProfileHero.test.ts`**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement `components/sections/ProfileHero.tsx`**
- [ ] **Step 4: Run test to verify pass**
- [ ] **Step 5: Commit**

---

### Task 2: Komponen ProfileBioBento (Biodata, Wilayah, & Peran Dewan)

**Files:**
- Create: `components/sections/ProfileBioBento.tsx`
- Create: `tests/components/ProfileBioBento.test.ts`

**Interfaces:**
- Produces: `<ProfileBioBento />` component

- [ ] **Step 1: Write test in `tests/components/ProfileBioBento.test.ts`**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement `components/sections/ProfileBioBento.tsx`**
- [ ] **Step 4: Run test to verify pass**
- [ ] **Step 5: Commit**

---

### Task 3: Komponen ProfileValues (4 Nilai Integritas Pengabdian)

**Files:**
- Create: `components/sections/ProfileValues.tsx`
- Create: `tests/components/ProfileValues.test.ts`

**Interfaces:**
- Produces: `<ProfileValues />` component

- [ ] **Step 1: Write test in `tests/components/ProfileValues.test.ts`**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement `components/sections/ProfileValues.tsx`**
- [ ] **Step 4: Run test to verify pass**
- [ ] **Step 5: Commit**

---

### Task 4: Komponen ProfileTimeline (Linimasa Interaktif 2014-2026)

**Files:**
- Create: `components/sections/ProfileTimeline.tsx`
- Create: `tests/components/ProfileTimeline.test.ts`

**Interfaces:**
- Produces: `<ProfileTimeline />` component

- [ ] **Step 1: Write test in `tests/components/ProfileTimeline.test.ts`**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement `components/sections/ProfileTimeline.tsx`**
- [ ] **Step 4: Run test to verify pass**
- [ ] **Step 5: Commit**

---

### Task 5: Komponen ProfileCTA, Perakitan `app/(public)/profil/page.tsx`, & Verifikasi Sistem

**Files:**
- Create: `components/sections/ProfileCTA.tsx`
- Modify: `app/(public)/profil/page.tsx`
- Create: `tests/components/ProfilPage.test.ts`

**Interfaces:**
- Produces: `<ProfileCTA />` & updated `<ProfilPage />`

- [ ] **Step 1: Implement `components/sections/ProfileCTA.tsx`**
- [ ] **Step 2: Assemble `app/(public)/profil/page.tsx`**
- [ ] **Step 3: Write and run `tests/components/ProfilPage.test.ts`**
- [ ] **Step 4: Run full test suite & Next.js type check**
- [ ] **Step 5: Commit**
