# Rombak Halaman Capaian & Fitur Advokasi Dewan Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Merombak total halaman Capaian (`/capaian`) dan fitur Cek PIP (`/capaian/cek-pip`) menjadi portal data advokasi legislatif transparan, interaktif, dan modern berstandar Emerald Prestige & Warm Gold.

**Architecture:** Membangun sub-komponen modular (`CapaianHero`, `CapaianStatsGrid`, `CapaianInteractiveCharts`, `CapaianExplorer`, `CekPIPForm`) dan merakitnya di Server Component `app/(public)/capaian/page.tsx` serta `app/(public)/capaian/cek-pip/page.tsx`.

**Tech Stack:** Next.js 15, React 19, Tailwind CSS 3.4, Framer Motion 11, Lucide React, Vitest 3, TypeScript 5.

**Spec:** `docs/superpowers/specs/2026-09-03-capaian-page-revamp-design.md`

---

### Task 1: Komponen CapaianHero Section

**Files:**
- Create: `components/sections/CapaianHero.tsx`
- Create: `tests/components/CapaianHero.test.ts`

- [ ] **Step 1: Write test in `tests/components/CapaianHero.test.ts`**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement `components/sections/CapaianHero.tsx`**
- [ ] **Step 4: Run test to verify pass**
- [ ] **Step 5: Commit**

---

### Task 2: Komponen CapaianStatsGrid (4 Kartu KPI Interaktif)

**Files:**
- Create: `components/sections/CapaianStatsGrid.tsx`
- Create: `tests/components/CapaianStatsGrid.test.ts`

- [ ] **Step 1: Write test in `tests/components/CapaianStatsGrid.test.ts`**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement `components/sections/CapaianStatsGrid.tsx`**
- [ ] **Step 4: Run test to verify pass**
- [ ] **Step 5: Commit**

---

### Task 3: Komponen CapaianInteractiveCharts (Dashboard Tab Analitik Visual)

**Files:**
- Create: `components/charts/CapaianInteractiveCharts.tsx`
- Create: `tests/components/CapaianInteractiveCharts.test.ts`

- [ ] **Step 1: Write test in `tests/components/CapaianInteractiveCharts.test.ts`**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement `components/charts/CapaianInteractiveCharts.tsx`**
- [ ] **Step 4: Run test to verify pass**
- [ ] **Step 5: Commit**

---

### Task 4: Komponen CapaianExplorer (Smart Search & Filter 23 Kelurahan)

**Files:**
- Create: `components/sections/CapaianExplorer.tsx`
- Create: `tests/components/CapaianExplorer.test.ts`

- [ ] **Step 1: Write test in `tests/components/CapaianExplorer.test.ts`**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement `components/sections/CapaianExplorer.tsx`**
- [ ] **Step 4: Run test to verify pass**
- [ ] **Step 5: Commit**

---

### Task 5: Revamp Form Cek SK & Halaman `/capaian/cek-pip`

**Files:**
- Modify: `components/forms/CekPIPForm.tsx`
- Modify: `app/(public)/capaian/cek-pip/page.tsx`
- Create: `tests/components/CekPIPPage.test.ts`

- [ ] **Step 1: Update `components/forms/CekPIPForm.tsx`**
- [ ] **Step 2: Update `app/(public)/capaian/cek-pip/page.tsx`**
- [ ] **Step 3: Write and run `tests/components/CekPIPPage.test.ts`**
- [ ] **Step 4: Commit**

---

### Task 6: Perakitan `app/(public)/capaian/page.tsx` & Verifikasi Sistem

**Files:**
- Modify: `app/(public)/capaian/page.tsx`
- Create: `tests/components/CapaianPage.test.ts`

- [ ] **Step 1: Update `app/(public)/capaian/page.tsx`**
- [ ] **Step 2: Write and run `tests/components/CapaianPage.test.ts`**
- [ ] **Step 3: Run full test suite & TypeScript typecheck**
- [ ] **Step 4: Commit**
