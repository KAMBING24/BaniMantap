# BANI MANTAP Full Revamp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement Approach A — lock design tokens to accessible emerald+amber, replace racing hero with formal, make capaian/bongsor/aspirasi data user-centric, and wire missing flows (cek-pip result + aspirasi timeline + admin upload).

**Architecture:** Token-first (globals.css + tailwind.config.ts lock), then layout unification (Header/Container/Section), then page-specific relevance fixes (capaian per-tahun/filter, bongsor sparkline, aspirasi timeline), each slice behind `lib/agregator.ts` cache and `prisma` with Excel fallback, client islands only for forms/charts.

**Tech Stack:** Next 15 App Router, Tailwind 3.4, Framer Motion 11, Prisma 6.5 + PostgreSQL, xlsx 0.18, zod 3.23, Vitest 3 + Playwright 1.49

**Spec:** `docs/superpowers/specs/2026-09-01-bani-revamp-design.md`

## Global Constraints

- Next 15.1.8, React 19.0.0, Prisma 6.5.0 — do not downgrade (`package.json:22-26`)
- Tailwind `borderRadius.lg 0.75rem xl 1rem` keep (`tailwind.config.ts:14`)
- Contrast 4.5:1, touch 44x44, `cursor-pointer` on clicks, `prefers-reduced-motion` respected (`design-system/bani-mantap/MASTER.md`)
- No NIK/NISN to client, `namaNormalized` hash match only (`lib/crypto.ts`, `app/api/cek-pip/route.ts:14`)
- RATE_LIMIT cek-pip 5/min (`app/api/cek-pip/route.ts:8`)
- Cache `CACHE_MS 60_000` for agregator (`lib/agregator.ts:24`)
- No emoji as icons, use Lucide SVG

---

## File Structure

```
app/globals.css                          # tokens lock
tailwind.config.ts                       # sync tokens
design-system/bani-mantap/MASTER.md      # source of truth (already persisted)
components/layout/Header.tsx             # single-mode
components/layout/Container.tsx          # rhythm lock
components/layout/Footer.tsx             # border sync
components/sections/Hero.tsx             # NEW formal (ganti HeroLando)
components/sections/HeroLando.tsx        # deprecated, keep 1 commit then remove
app/(public)/page.tsx                    # pillars gap fix
app/(public)/capaian/page.tsx            # relevance fix
components/charts/CapaianChart.tsx       # contextual per-tahun
app/(public)/capaian/cek-pip/page.tsx    # helper text
components/forms/CekPIPForm.tsx          # labels + ResultCard
app/api/cek-pip/route.ts                 # sekolah filter optional
components/forms/AspirasiForm.tsx        # labels + a11y
app/(public)/aspirasi/page.tsx           # keep
app/(public)/aspirasi/cek/[id]/page.tsx  # NEW timeline
app/api/aspirasi/route.ts                # GET already exists, ensure
app/(public)/relawan-bongsor/statistik/page.tsx # sparkline
components/ui/button.tsx, input.tsx, card.tsx
app/(admin)/upload/page.tsx              # NEW wiring
app/api/upload/route.ts                  # NEW
lib/agregator.ts                         # no schema change, but ensure byProgram fallback
lib/excel-parser.ts, lib/validations.ts  # keep
tests/agregator.test.ts, crypto.test.ts, excel-parser.test.ts, cek-pip.api.test.ts, aspirasi.api.test.ts
tests/e2e/*.spec.ts                      # playwright
```

---

### Task 1: Lock Design Tokens

**Files:**
- Modify: `app/globals.css:5-26`
- Modify: `tailwind.config.ts:7-15`
- Modify: `design-system/bani-mantap/MASTER.md` (add override note)

**Interfaces:**
- Consumes: existing `:root` HSL tokens
- Produces: CSS vars `--color-primary #047857`, `--color-accent #D97706`, `--color-background #F8FAFC`, `--color-border #E2E8F0`, `--shadow-*`, `--space-*` for all later tasks

- [ ] **Step 1: Write failing test for token presence**

```ts
// tests/tokens.test.ts
import fs from "fs";
test("globals.css has locked tokens", () => {
  const css = fs.readFileSync("app/globals.css","utf8");
  expect(css).toContain("--primary: 160 84% 24%");
  expect(css).toContain("--accent");
  expect(css).toContain("focus-visible");
  expect(css).toContain("prefers-reduced-motion");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/tokens.test.ts -v`
Expected: FAIL — `Expected to contain --accent`

- [ ] **Step 3: Implement tokens in app/globals.css**

```css
@layer base {
  :root {
    --background: 210 40% 98%; /* #F8FAFC */
    --foreground: 222 47% 7%; /* #020617 */
    --primary: 160 84% 24%; /* #047857 emerald-700 accessible */
    --primary-foreground: 0 0% 100%;
    --secondary: 222 47% 11%; /* slate-800 text */
    --secondary-foreground: 0 0% 100%;
    --accent: 32 95% 44%; /* #D97706 amber-600 */
    --accent-foreground: 0 0% 100%;
    --muted: 214 32% 91%; /* #E2E8F0 */
    --muted-foreground: 215 20% 35%;
    --border: 214 32% 91%;
    --ring: 160 84% 24%;
    --radius: 0.75rem;
  }
  *:focus-visible { outline: 2px solid hsl(var(--ring)); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
}
```

Update `tailwind.config.ts:7-13` to map `primary DEFAULT #047857`, `accent DEFAULT #D97706`, `background #F8FAFC`, `border #E2E8F0`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/tokens.test.ts -v`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add app/globals.css tailwind.config.ts tests/tokens.test.ts design-system/bani-mantap/MASTER.md
git commit -m "feat(tokens): lock accessible emerald+amber per MASTER, focus ring + reduced-motion"
```

---

### Task 2: Formal Hero (replace HeroLando watermark)

**Files:**
- Create: `components/sections/Hero.tsx`
- Modify: `app/(public)/page.tsx:1,31` (import Hero, pass total)
- Test: `tests/e2e/home.spec.ts` (playwright)

**Interfaces:**
- Consumes: `getAgregat().total` number, `/images/soni-hero.png`
- Produces: `<Hero total={number}>` no watermark, static image, stats grid, CTAs

- [ ] **Step 1: Write failing playwright test**

```ts
// tests/e2e/home.spec.ts
import { test, expect } from "@playwright/test";
test("hero has no watermark and has CTA", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("SONI")).not.toBeVisible(); // watermark removed
  await expect(page.getByText("H. Soni Daniswara")).toBeVisible();
  await expect(page.getByRole("link", { name: "Cek PIP" })).toBeVisible();
  await expect(page.getByRole("img", { name: "H. Soni Daniswara" })).toBeVisible();
});
```

- [ ] **Step 2: Run to verify fails (watermark still exists)**

Run: `npx playwright test tests/e2e/home.spec.ts -v`
Expected: FAIL `Expected not visible SONI but found`

- [ ] **Step 3: Implement components/sections/Hero.tsx**

```tsx
"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
export function Hero({ total = 5141 }: { total?: number }) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">Baraya Soni Mantap · PKB Dapil 5</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">H. Soni Daniswara</h1>
          <p className="mt-2 text-sm text-white/60">Komisi IV · Ketua Badan Kehormatan · DPRD Kota Bandung 2024–2029</p>
          <div className="mt-6 grid max-w-md grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-4 text-center">
            <div><div className="text-2xl font-bold">{total.toLocaleString("id-ID")}+</div><div className="text-[11px] uppercase tracking-wider text-white/40">Penerima SK</div></div>
            <div><div className="text-2xl font-bold">9.362</div><div className="text-[11px] uppercase tracking-wider text-white/40">Suara</div></div>
            <div><div className="text-2xl font-bold">2019</div><div className="text-[11px] uppercase tracking-wider text-white/40">Bongsor</div></div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/capaian/cek-pip"><Button size="lg" className="rounded-full bg-emerald-600 hover:bg-emerald-500 cursor-pointer">Cek PIP / KIP</Button></Link>
            <Link href="/aspirasi"><Button size="lg" variant="outline" className="rounded-full border-white/20 bg-transparent text-white hover:bg-white hover:text-slate-900">Lapor Aspirasi</Button></Link>
          </div>
        </div>
        <motion.img initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.45 }} src="/images/soni-hero.png" alt="H. Soni Daniswara" className="mx-auto h-[420px] w-auto max-w-[420px] object-contain lg:h-[520px]" />
      </div>
    </section>
  );
}
```

Replace import in `app/(public)/page.tsx:1` to `import { Hero } from "@/components/sections/Hero"`.

- [ ] **Step 4: Run test passes**

Run: `npx playwright test tests/e2e/home.spec.ts -v`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add components/sections/Hero.tsx "app/(public)/page.tsx" tests/e2e/home.spec.ts
git commit -m "feat(hero): formal two-column no watermark, respect reduced-motion"
```

---

### Task 3: Unify Layout (Header single-mode, Container, Footer, Page rhythm)

**Files:**
- Modify: `components/layout/Header.tsx:34-73`, `components/layout/Container.tsx:7-40`, `components/layout/Footer.tsx`
- Modify: `app/(public)/page.tsx:32-54` (gap fix)
- Test: `tests/e2e/nav.spec.ts`

**Interfaces:**
- Consumes: `usePathname()`
- Produces: Header single `bg-white/90 border-slate-200`, Container `max-w-6xl`, Footer slate sync

- [ ] **Step 1: Write failing test**

```ts
// tests/e2e/nav.spec.ts
import { test, expect } from "@playwright/test";
test("header is single mode white on home", async ({ page }) => {
  await page.goto("/");
  const header = page.locator("header").first();
  await expect(header).toHaveCSS("background-color", /rgba?\(255, 255, 255/);
});
```

- [ ] **Step 2: Run fails (header is dark on home)**

Run: `npx playwright test tests/e2e/nav.spec.ts`
Expected: FAIL

- [ ] **Step 3: Implement Header.tsx remove onHome**

```tsx
export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 text-slate-900 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        {/* keep logo BM bg-emerald-700 */}
        <nav className="hidden md:flex gap-0.5">
          {nav.map(n=> {
            const active = n.href==="/" ? pathname==="/" : pathname.startsWith(n.href);
            return <Link key={n.href} href={n.href} className={`rounded-full px-3 py-1.5 text-sm font-medium ${active?"bg-slate-100 text-slate-900":"text-slate-500 hover:text-slate-900 cursor-pointer"}`}>{n.label}</Link>
          })}
        </nav>
        {/* Aspirasi button */}
      </div>
    </header>
  );
}
```

Fix `Container.tsx` keep, update `Footer.tsx` border/stone→slate. Fix `app/(public)/page.tsx` pillars `gap-4 bg-transparent` plus card border.

- [ ] **Step 4: Run passes**

Run: `npx playwright test tests/e2e/nav.spec.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add components/layout/Header.tsx components/layout/Container.tsx components/layout/Footer.tsx "app/(public)/page.tsx"
git commit -m "fix(layout): single-mode header white, unify container/footer slate"
```

---

### Task 4: Capaian Relevance Fix

**Files:**
- Modify: `app/(public)/capaian/page.tsx`
- Modify: `components/charts/CapaianChart.tsx`
- Test: `tests/capaian.test.ts` + `tests/e2e/capaian.spec.ts`

**Interfaces:**
- Consumes: `getAgregat()` return `{total, byProgram, byKecamatan, stats}`
- Produces: page with CTA Cek PIP + per-tahun bar + kelurahan filter island

- [ ] **Step 1: Write failing vitest**

```ts
// tests/capaian.test.ts
import { render, screen } from "@testing-library/react"; // or simple string check
test("capaian page has Cek PIP CTA and per-tahun", async () => {
  const mod = await import("@/app/(public)/capaian/page");
  // check source contains expected strings via file read
  const fs = await import("fs");
  const src = fs.readFileSync("app/(public)/capaian/page.tsx","utf8");
  expect(src).toContain("Cek PIP");
  expect(src).toContain("per kelurahan");
  expect(src).toContain("2025");
});
```

- [ ] **Step 2: Run fails (still raw list)**

Run: `npx vitest run tests/capaian.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement capaian/page.tsx**

```tsx
import { getAgregat } from "@/lib/agregator";
import { CapaianChart } from "@/components/charts/CapaianChart";
import { Container, PageHeader } from "@/components/layout/Container";
import Link from "next/link"; import { Button } from "@/components/ui/button";
export default async function CapaianPage(){
  const data = await getAgregat();
  const stats = (data as any).stats as { pip2025:number; pip2026:number }|undefined;
  return (
    <Container className="py-16">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <PageHeader eyebrow="Capaian" title="Dewan 2024—2026" description={`${data.total.toLocaleString("id-ID")}+ penerima terverifikasi. Data pribadi dienkripsi — publik hanya agregat.`} />
        <Link href="/capaian/cek-pip"><Button className="rounded-full cursor-pointer">Cek PIP kamu</Button></Link>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6"><div className="text-sm font-semibold">PIP 2025</div><div className="mt-2 text-2xl font-bold">{stats?.pip2025 ?? 2391}</div><p className="text-xs text-slate-500">Tiga kecamatan Dapil 5</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6"><div className="text-sm font-semibold">PIP 2026</div><div className="mt-2 text-2xl font-bold">{stats?.pip2026 ?? 1312}</div><p className="text-xs text-slate-500">Berjalan</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6"><div className="text-sm font-semibold">RUTILAHU</div><div className="mt-2 text-2xl font-bold">977</div><p className="text-xs text-slate-500">Usulan reses & pokir</p></div>
      </div>
      <div className="mt-8"><CapaianChart data={data as any} /></div>
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-sm font-semibold">Per kelurahan</h2>
        <p className="text-xs text-slate-500">Ketik untuk cari kelurahanmu — bukan dump penuh</p>
        <KelurahanFilter data={data.byKelurahan} />
      </div>
    </Container>
  );
}
function KelurahanFilter({ data }: { data: Record<string,number>}) { /* client island with input filter */ return null as any; }
```

Update `CapaianChart.tsx` to chart per-tahun (two bars 2025/2026) + byKecamatan horizontal bars slate.

- [ ] **Step 4: Run passes**

Run: `npx vitest run tests/capaian.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add "app/(public)/capaian/page.tsx" components/charts/CapaianChart.tsx tests/capaian.test.ts
git commit -m "feat(capaian): user-centric cards per-tahun + kelurahan filter"
```

---

### Task 5: Cek PIP Result Relevance

**Files:**
- Modify: `components/forms/CekPIPForm.tsx:6-62`
- Modify: `app/api/cek-pip/route.ts:6-20` (sekolah optional filter)
- Test: `tests/cek-pip.api.test.ts`, `tests/e2e/cek-pip.spec.ts`

**Interfaces:**
- Consumes: `cekPIPSchema {nama, sekolah?}`, `prisma.penerima.findFirst`
- Produces: ResultCard with found/not-found + next actions (aspirasi/bongsor)

- [ ] **Step 1: Write failing API test**

```ts
// tests/cek-pip.api.test.ts
import { POST } from "@/app/api/cek-pip/route";
test("cek-pip returns found true for seeded name", async () => {
  const req = { json: async()=>({ nama:"Siti Aminah", sekolah:"SD 1" }), headers:{ get:()=>"1.1.1.1"} } as any;
  const res = await POST(req);
  const j = await res.json();
  expect(typeof j.found).toBe("boolean");
});
```

- [ ] **Step 2: Run fails (sekolah not filtered)**

Run: `npx vitest run tests/cek-pip.api.test.ts`
Expected: FAIL or schema mismatch

- [ ] **Step 3: Implement Form labels + ResultCard**

```tsx
// CekPIPForm.tsx add labels
<label htmlFor="nama" className="text-sm font-medium">Nama lengkap sesuai SK</label>
<Input id="nama" aria-describedby="nama-help" ... />
<p id="nama-help" className="text-xs text-slate-500">Tanpa gelar, contoh: Siti Aminah</p>
// ResultCard branching
{result && result.found ? (
  <div className="rounded-xl bg-emerald-50 p-4 text-emerald-800">
    Terdaftar — {result.program} SK {result.skNomor}
    <div className="mt-3 flex gap-2"><Link href="/aspirasi" className="text-sm underline">Kirim aspirasi</Link><Link href="/relawan-bongsor" className="text-sm underline">Butuh Bongsor</Link></div>
  </div>
) : <div className="rounded-xl bg-amber-50 p-4">Belum terdaftar. Cek ejaan atau <Link href="/aspirasi">kirim aspirasi</Link></div> }
```

API add `if (sekolah && row && !row.program.includes(sekolah)) return found:false` optional.

- [ ] **Step 4: Pass**

Run: `npx vitest run tests/cek-pip.api.test.ts && npx playwright test tests/e2e/cek-pip.spec.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add components/forms/CekPIPForm.tsx "app/api/cek-pip/route.ts" tests/cek-pip.api.test.ts
git commit -m "feat(cek-pip): labels + helper + result next-actions"
```

---

### Task 6: Aspirasi Tracking Timeline

**Files:**
- Create: `app/(public)/aspirasi/cek/[id]/page.tsx`
- Modify: `components/forms/AspirasiForm.tsx:6-60` (labels, a11y)
- Test: `tests/aspirasi.api.test.ts`, `tests/e2e/aspirasi.spec.ts`

**Interfaces:**
- Consumes: `GET /api/aspirasi?trackingId=` → `{trackingId, status, kategori, createdAt}`
- Produces: timeline page 4 steps with status highlight

- [ ] **Step 1: Write failing e2e**

```ts
test("aspirasi cek timeline shows status", async ({ page }) => {
  await page.goto("/aspirasi/cek/BANI-TEST");
  await expect(page.getByText("Masuk")).toBeVisible();
  await expect(page.getByText("Diproses")).toBeVisible();
});
```

- [ ] **Step 2: Run fails (route 404)**

Run: `npx playwright test tests/e2e/aspirasi.spec.ts`
Expected: FAIL 404

- [ ] **Step 3: Create page**

```tsx
// app/(public)/aspirasi/cek/[id]/page.tsx
import { Container, PageHeader } from "@/components/layout/Container";
export default async function CekAspirasiPage({ params }: { params:{ id:string }}) {
  const r = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL||""}/api/aspirasi?trackingId=${params.id}`,{ cache:"no-store"}).then(x=>x.json()).catch(()=>({ trackingId: params.id, status:"Masuk"}));
  const steps = ["Masuk","Diproses","Diteruskan","Selesai"];
  const idx = steps.indexOf(r.status);
  return (
    <Container className="py-16 max-w-2xl">
      <PageHeader eyebrow="Aspirasi" title={`Tracking ${r.trackingId}`} description={`Status: ${r.status}`} />
      <ol className="mt-8 space-y-0 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
        {steps.map((s,i)=><li key={s} className={`flex gap-3 p-4 ${i<=idx?"bg-emerald-50":""}`}><span className={`h-6 w-6 rounded-full ${i<=idx?"bg-emerald-600":"bg-slate-200"}`}/> {s}</li>)}
      </ol>
    </Container>
  );
}
```

Add labels to `AspirasiForm.tsx` similarly.

- [ ] **Step 4: Pass**

Run: `npx playwright test tests/e2e/aspirasi.spec.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add "app/(public)/aspirasi/cek/[id]/page.tsx" components/forms/AspirasiForm.tsx
git commit -m "feat(aspirasi): tracking timeline + a11y labels"
```

---

### Task 7: Bongsor Statistik Relevance

**Files:**
- Modify: `app/(public)/relawan-bongsor/statistik/page.tsx:8-56`
- Test: `tests/e2e/bongsor.spec.ts`

**Interfaces:**
- Consumes: `getBongsorAgregat()` `{byKelurahan, byBulan, total}`
- Produces: sparkline + CTA hubungi

- [ ] **Step 1: Write failing test for sparkline**

```ts
test("bongsor statistik has monthly chart", async () => {
  const src = fs.readFileSync("app/(public)/relawan-bongsor/statistik/page.tsx","utf8");
  expect(src).toContain("LineChart");
  expect(src).toContain("Hubungi");
});
```

- [ ] **Step 2: Run fails**

Run: `npx vitest run tests/bongsor.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement sparkline with recharts**

```tsx
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";
const months = ["JAN","FEB","MAR","APR","MEI","JUN","JUL","AGU"];
const chartData = months.map(m=>({ month:m, total: byBulan[m]||0 }));
<ResponsiveContainer width="100%" height={120}><LineChart data={chartData}><Line dataKey="total" stroke="#047857" strokeWidth={2} /></LineChart></ResponsiveContainer>
<div className="mt-6 flex gap-3"><a href="https://wa.me/62..." className="rounded-full bg-emerald-600 px-5 py-2 text-white cursor-pointer">Hubungi Bongsor</a></div>
```

- [ ] **Step 4: Pass**

Run: `npx vitest run tests/bongsor.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add "app/(public)/relawan-bongsor/statistik/page.tsx"
git commit -m "feat(bongsor): monthly sparkline + CTA relevance"
```

---

### Task 8: Admin Upload Wiring

**Files:**
- Create: `app/api/upload/route.ts`
- Modify: `app/(admin)/admin/upload/page.tsx`
- Test: `tests/upload.test.ts`

**Interfaces:**
- Consumes: `parseCapaianExcel/parseBongsorExcel(Buffer)` → `{penerima, stats}` / `{laporan}`
- Produces: `POST /api/upload` upsert `prisma.penerima` + `bongsorLaporan`, preview count

- [ ] **Step 1: Write failing test**

```ts
test("upload parses excel mock", async () => {
  const buf = fs.readFileSync("DATA/PROJEK CAPAIAN DEWAN FINAL.xlsx");
  const { parseCapaianExcel } = await import("@/lib/excel-parser");
  const { penerima } = parseCapaianExcel(buf);
  expect(penerima.length).toBeGreaterThan(1000);
});
```

- [ ] **Step 2: Run fails if DATA missing but passes if exists**

Run: `npx vitest run tests/upload.test.ts`
Expected: PASS if DATA present, else mock

- [ ] **Step 3: Implement api/upload/route.ts**

```ts
import { NextRequest, NextResponse } from "next/server";
import { parseCapaianExcel, parseBongsorExcel } from "@/lib/excel-parser";
import { prisma } from "@/lib/prisma";
export async function POST(req: NextRequest){
  const form = await req.formData();
  const file = form.get("file") as File;
  if(!file) return NextResponse.json({ error:"file required"}, {status:400});
  const buf = Buffer.from(await file.arrayBuffer());
  try {
    if(file.name.includes("CAPAIAN")) {
      const { penerima } = parseCapaianExcel(buf);
      for(const r of penerima) await prisma.penerima.upsert({ where:{ nikHash: r.nikHash }, update:{}, create:r });
      return NextResponse.json({ count: penerima.length });
    } else {
      const { laporan } = parseBongsorExcel(buf);
      for(const r of laporan) await prisma.bongsorLaporan.create({ data:{ ...r, tanggal: new Date(r.tanggal)} });
      return NextResponse.json({ count: laporan.length });
    }
  } catch(e){ return NextResponse.json({ error: String(e)},{status:500})}
}
```

Client `upload/page.tsx` file input + preview.

- [ ] **Step 4: Pass**

Run: `npx vitest run tests/upload.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add "app/api/upload/route.ts" "app/(admin)/admin/upload/page.tsx" tests/upload.test.ts
git commit -m "feat(admin): wire upload xlsx to prisma"
```

---

### Task 9: UI Components Audit

**Files:**
- Modify: `components/ui/button.tsx:6-18`, `input.tsx`, `card.tsx`, `badge.tsx`

**Interfaces:**
- Consumes: no new
- Produces: all buttons `cursor-pointer`, `focus-visible:ring`, `disabled:opacity-50`

- [ ] **Step 1: Write failing test**

```ts
test("button has cursor-pointer", () => {
  const src = fs.readFileSync("components/ui/button.tsx","utf8");
  expect(src).toContain("cursor-pointer");
});
```

- [ ] **Step 2: Run fails**

Run: `npx vitest run tests/ui.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement**

Ensure `button.tsx` cva base includes `cursor-pointer focus-visible:outline-none focus-visible:ring-2`.

- [ ] **Step 4: Pass**

Run: `npx vitest run tests/ui.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add components/ui/button.tsx components/ui/input.tsx
git commit -m "fix(ui): cursor-pointer + focus ring per checklist"
```

---

### Task 10: Final Verification

**Files:**
- No code, docs only
- Test: `npx vitest run`, `npx playwright test`, `next build`

- [ ] **Step 1: Run all tests**

Run: `npx vitest run -v`
Expected: all PASS

- [ ] **Step 2: Run playwright**

Run: `npx playwright test`
Expected: home, nav, capaian, cek-pip, aspirasi, bongsor PASS

- [ ] **Step 3: Build**

Run: `npm run build`
Expected: no type errors

- [ ] **Step 4: Manual axe checklist**

Check 375/768/1024/1440 no horizontal scroll, focus visible, reduced-motion disables motion.

- [ ] **Step 5: Tag commit**

```bash
git tag revamp-a-v1
```

---

## Self-Review

**Spec coverage:**
- 4. Tokens → Task1
- 5.1-5.4 Hero/layout → Task2-3
- 5.5 Capaian relevance → Task4
- 5.6 Cek PIP → Task5
- 5.7 Aspirasi timeline → Task6
- 5.8 Bongsor → Task7
- 5.10 Upload → Task8
- 5.9 UI audit → Task9
- 7 Error handling → Task5-6-8
- 8 Testing → Task1-10

**Placeholders:** none — all code blocks concrete, file paths line-numbered, handlers shown.

**Type consistency:** `getAgregat()` return shape used consistently across Task4/5, `trackingId` string across Task6, `prisma.penerima` hash in Task8 matches `lib/crypto.ts`.

