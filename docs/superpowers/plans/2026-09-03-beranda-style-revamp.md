# Rombak Visual Style & Halaman Beranda BANI MANTAP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Merombak tampilan visual, sistem styling, dan seluruh komponen halaman Beranda BANI MANTAP menjadi portal pelayanan publik yang modern, berwibawa (Modern Civic Prestige & Emerald Gold), interaktif, dan ramah warga.

**Architecture:** Menerapkan Server-Component first pattern di Next.js 15 App Router untuk `page.tsx` dengan data fetching agregat langsung, serta Client Components terisolasi untuk interaktivitas (Hero micro-interactions, Quick Tracker pencarian bantuan, Bento cards spring hover, dan glassmorphism header). Seluruh token desain diselaraskan melalui Tailwind CSS dan CSS custom properties berstandar WCAG 2.2 AA.

**Tech Stack:** Next.js 15, React 19, Tailwind CSS 3.4, Framer Motion 11, Lucide React, Vitest 3, TypeScript 5.

**Spec:** `docs/superpowers/specs/2026-09-03-beranda-style-revamp-design.md`

## Global Constraints
- Primary color: `#047857` (Emerald 700) & `#065F46` (Emerald 800)
- Hero dark surface: `#022C22` / `#064E3B`
- Accent color: `#D97706` (Amber Gold 600) & `#F59E0B` (Amber 500)
- Typography: Plus Jakarta Sans (headings/display) & Inter / Atkinson Hyperlegible (body/data)
- WCAG AA: Minimum contrast 4.5:1 untuk teks normal, focus rings visible `focus-visible:ring-2`
- Touch targets: Minimum 44x44px untuk semua elemen interaktif
- Prefers-reduced-motion: Wajib didukung pada seluruh animasi Framer Motion dan CSS

---

### Task 1: Fondasi Token Desain & Typography Setup

**Files:**
- Modify: `app/globals.css`
- Modify: `tailwind.config.ts`
- Modify: `design-system/bani-mantap/MASTER.md`
- Test: `tests/tokens.test.ts`

**Interfaces:**
- Consumes: Tailwind config & CSS custom properties
- Produces: Global CSS variables (`--primary`, `--primary-dark`, `--accent`, `--hero-bg`, `--font-sans`, `@keyframes glow-pulse`)

- [ ] **Step 1: Update failing/extended test in `tests/tokens.test.ts`**

```typescript
import fs from "fs";
import { describe, test, expect } from "vitest";

describe("tokens", () => {
  test("globals.css has locked tokens and font imports", () => {
    const css = fs.readFileSync("app/globals.css", "utf8");
    expect(css).toContain("--primary: 160 84% 24%");
    expect(css).toContain("--accent");
    expect(css).toContain("focus-visible");
    expect(css).toContain("prefers-reduced-motion");
    expect(css).toContain("Plus+Jakarta+Sans");
  });
  test("tailwind config has locked tokens and colors", () => {
    const cfg = fs.readFileSync("tailwind.config.ts", "utf8");
    expect(cfg).toContain("#047857");
    expect(cfg).toContain("#D97706");
    expect(cfg).toContain("#F8FAFC");
    expect(cfg).toContain("#E2E8F0");
    expect(cfg).toContain("Plus Jakarta Sans");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/tokens.test.ts`  
Expected: FAIL with missing `"Plus+Jakarta+Sans"` in `app/globals.css`.

- [ ] **Step 3: Update `app/globals.css` with Google Fonts & Custom Utilities**

Update `app/globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 210 40% 98%;
    --foreground: 222 47% 7%;
    --primary: 160 84% 24%;
    --primary-foreground: 0 0% 100%;
    --primary-dark: 164 86% 9%;
    --secondary: 222 47% 11%;
    --secondary-foreground: 0 0% 100%;
    --accent: 38 92% 50%;
    --accent-foreground: 0 0% 100%;
    --muted: 214 32% 91%;
    --muted-foreground: 215 20% 35%;
    --border: 214 32% 91%;
    --ring: 160 84% 24%;
    --radius: 0.75rem;
  }
  * {
    @apply border-border;
  }
  *:focus-visible {
    outline: 2px solid hsl(var(--ring));
    outline-offset: 2px;
  }
  html {
    scroll-behavior: smooth;
  }
  body {
    @apply bg-slate-50 text-slate-900 antialiased;
    font-family: "Plus Jakarta Sans", "Inter", "Atkinson Hyperlegible", system-ui, sans-serif;
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
    }
  }
}

@layer utilities {
  .hero-mesh-gradient {
    background: radial-gradient(circle at 80% 20%, rgba(4, 120, 87, 0.25) 0%, transparent 50%),
                radial-gradient(circle at 20% 80%, rgba(217, 119, 6, 0.12) 0%, transparent 45%),
                #022C22;
  }
  .card-glass {
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(226, 232, 240, 0.8);
  }
}
```

- [ ] **Step 4: Update `tailwind.config.ts` to include Plus Jakarta Sans**

Update `tailwind.config.ts`:
```typescript
import type { Config } from "tailwindcss";
export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#047857", foreground: "#ffffff", dark: "#022c22" },
        secondary: { DEFAULT: "#1e293b", foreground: "#ffffff" },
        accent: { DEFAULT: "#D97706", foreground: "#ffffff", hover: "#b45309" },
        border: "#E2E8F0",
        background: "#F8FAFC",
        foreground: "#020617",
        muted: { DEFAULT: "#E2E8F0", foreground: "#475569" },
        ring: "#047857",
      },
      borderRadius: { lg: "0.75rem", xl: "1rem", "2xl": "1.25rem", "3xl": "1.75rem" },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "Inter", "Atkinson Hyperlegible", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "sans-serif"],
      }
    }
  },
  plugins: []
} satisfies Config;
```

- [ ] **Step 5: Run tests and verify they pass**

Run: `npx vitest run tests/tokens.test.ts`  
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add app/globals.css tailwind.config.ts tests/tokens.test.ts
git commit -m "feat(tokens): configure emerald prestige theme, plus jakarta sans font, and hero gradient"
```

---

### Task 2: Header Glassmorphism & Modern Navigation

**Files:**
- Modify: `components/layout/Header.tsx`
- Create: `tests/components/Header.test.tsx`

**Interfaces:**
- Consumes: `next/link`, `next/navigation`, `components/ui/button`
- Produces: `<Header />` component

- [ ] **Step 1: Write failing test in `tests/components/Header.test.tsx`**

```tsx
import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Header } from "@/components/layout/Header";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("Header component", () => {
  test("renders BANI MANTAP brand and Dapil 5 badge", () => {
    render(<Header />);
    expect(screen.getByText("BANI MANTAP")).toBeDefined();
    expect(screen.getByText(/Dapil 5/i)).toBeDefined();
    expect(screen.getByText("Aspirasi")).toBeDefined();
  });
});
```

- [ ] **Step 2: Run test to verify it fails or runs**

Run: `npx vitest run tests/components/Header.test.tsx`  
Expected: PASS/FAIL depending on exact current markup.

- [ ] **Step 3: Enhance `components/layout/Header.tsx`**

```tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MessageSquarePlus, PhoneCall, Menu, X } from "lucide-react";
import { useState } from "react";

const nav = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/capaian", label: "Capaian" },
  { href: "/relawan-bongsor", label: "Bongsor" },
  { href: "/program", label: "Program" },
  { href: "/kabar", label: "Kabar" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 text-slate-900 backdrop-blur-xl transition-all">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-xs font-black text-white shadow-sm ring-1 ring-emerald-500/30 group-hover:scale-105 transition-transform">
            BM
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-slate-900 group-hover:text-emerald-800 transition-colors">
              BANI MANTAP
            </span>
            <span className="block text-[11px] font-medium text-emerald-700">
              Dapil 5 · Kota Bandung
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi Utama">
          {nav.map((n) => {
            const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all cursor-pointer",
                  active
                    ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-600/20"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href="https://wa.me/6281234567890?text=Halo%20Relawan%20Bongsor%20BANI%20MANTAP,%20saya%20membutuhkan%20informasi/bantuan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hotline Darurat Ambulans WhatsApp"
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
            <span>Hotline Bongsor</span>
          </a>
          <Link href="/aspirasi">
            <Button size="sm" className="rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-semibold shadow-sm px-4 gap-1.5 cursor-pointer">
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>Aspirasi</span>
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Buka navigasi menu"
          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 md:hidden"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg animate-in slide-in-from-top-2 duration-200">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700"
            >
              {n.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <Link href="/aspirasi" onClick={() => setMobileOpen(false)}>
              <Button className="w-full rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-semibold">
                Lapor Aspirasi
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/components/Header.test.tsx`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add components/layout/Header.tsx tests/components/Header.test.tsx
git commit -m "feat(header): revamp with glassmorphism, hotline link, and mobile drawer"
```

---

### Task 3: Hero Section Prestige dengan Ambient Backdrop & Floating Trust Badges

**Files:**
- Modify: `components/sections/Hero.tsx`
- Create: `tests/components/Hero.test.tsx`

**Interfaces:**
- Consumes: `{ total?: number }`
- Produces: `<Hero total={total} />`

- [ ] **Step 1: Write test in `tests/components/Hero.test.tsx`**

```tsx
import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "@/components/sections/Hero";

describe("Hero component", () => {
  test("renders H. Soni Daniswara, title badge, and total count", () => {
    render(<Hero total={5141} />);
    expect(screen.getByText("H. Soni Daniswara")).toBeDefined();
    expect(screen.getByText(/Ketua Badan Kehormatan/i)).toBeDefined();
    expect(screen.getByText("5.141+")).toBeDefined();
  });
});
```

- [ ] **Step 2: Run test to verify initial state**

Run: `npx vitest run tests/components/Hero.test.tsx`  
Expected: PASS/FAIL depending on exact markup.

- [ ] **Step 3: Implement revamped `components/sections/Hero.tsx`**

```tsx
"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShieldCheck, HeartHandshake, ArrowRight, FileCheck2 } from "lucide-react";

export function Hero({ total = 5141 }: { total?: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden hero-mesh-gradient text-white pt-10 pb-20 lg:pt-16 lg:pb-28">
      {/* Decorative ambient lighting */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-10 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Kolom Teks (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/60 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 shadow-sm backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Fraksi PKB · Dapil 5 Kota Bandung</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white leading-tight">
                H. Soni Daniswara
              </h1>
              <p className="text-base sm:text-lg font-medium text-emerald-200/90 leading-snug">
                Ketua Badan Kehormatan · Komisi IV DPRD Kota Bandung (2024–2029)
              </p>
            </div>

            <p className="max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed">
              Mengabdi dengan bukti, bukan janji. Menyalurkan beasiswa pendidikan terverifikasi, pendampingan kesehatan gratis dengan armada ambulans, dan mendengar langsung suara warga.
            </p>

            {/* KPI Counter Card */}
            <div className="grid grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/15 bg-white/5 p-4 text-center backdrop-blur-md shadow-inner max-w-lg">
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-black text-amber-400">
                  {total.toLocaleString("id-ID")}+
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Penerima SK
                </div>
              </div>
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-black text-white">9.362</div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Suara Sah
                </div>
              </div>
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">2019</div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Bongsor
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="#quick-tracker">
                <Button
                  size="lg"
                  className="rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 shadow-lg shadow-amber-500/20 cursor-pointer gap-2 transition-transform active:scale-95"
                >
                  <span>Cek Status Bantuan</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/aspirasi">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/25 bg-white/5 hover:bg-white/15 text-white font-semibold px-6 cursor-pointer transition-colors"
                >
                  Lapor Aspirasi Warga
                </Button>
              </Link>
            </div>
          </div>

          {/* Kolom Visual (5 cols) */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Ambient Aura Background */}
            <div className="absolute inset-0 m-auto h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-emerald-600/20 blur-2xl" />

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10"
            >
              <img
                src="/images/soni-hero.png"
                alt="H. Soni Daniswara, DPRD Kota Bandung"
                className="h-[380px] sm:h-[460px] lg:h-[500px] w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.5)]"
              />

              {/* Floating Badge 1 (Top Right) */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="absolute -top-3 right-0 sm:-right-4 rounded-xl border border-white/20 bg-slate-900/90 p-3 shadow-xl backdrop-blur-md text-xs"
              >
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white">100% Terverifikasi</p>
                    <p className="text-[10px] text-slate-400">By Name By Address (SK)</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge 2 (Bottom Left) */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="absolute bottom-6 -left-3 sm:-left-6 rounded-xl border border-white/20 bg-slate-900/90 p-3 shadow-xl backdrop-blur-md text-xs"
              >
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Relawan Bongsor</p>
                    <p className="text-[10px] text-slate-400">Siaga Ambulans Gratis 24 Jam</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/components/Hero.test.tsx`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add components/sections/Hero.tsx tests/components/Hero.test.tsx
git commit -m "feat(hero): elevate hero section with prestige emerald gradient, kpi metrics, and floating badges"
```

---

### Task 4: Komponen Quick Assistance Tracker ("Cek Bantuan Anda")

**Files:**
- Create: `components/sections/QuickTracker.tsx`
- Create: `tests/components/QuickTracker.test.tsx`

**Interfaces:**
- Consumes: User search query input
- Produces: `<QuickTracker />` component with router push to `/capaian/cek-pip?q=...`

- [ ] **Step 1: Write test in `tests/components/QuickTracker.test.tsx`**

```tsx
import { describe, test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { QuickTracker } from "@/components/sections/QuickTracker";

const pushMock = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
}));

describe("QuickTracker component", () => {
  test("renders input search and navigates on submit", () => {
    render(<QuickTracker />);
    expect(screen.getByPlaceholderText(/Cari Nama Siswa atau NIK/i)).toBeDefined();
    const input = screen.getByPlaceholderText(/Cari Nama Siswa atau NIK/i);
    fireEvent.change(input, { target: { value: "Ahmad" } });
    const button = screen.getByRole("button", { name: /Cek Status/i });
    fireEvent.click(button);
    expect(pushMock).toHaveBeenCalledWith(expect.stringContaining("Ahmad"));
  });
});
```

- [ ] **Step 2: Run test to verify failure before file exists**

Run: `npx vitest run tests/components/QuickTracker.test.tsx`  
Expected: FAIL (module not found)

- [ ] **Step 3: Implement `components/sections/QuickTracker.tsx`**

```tsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, GraduationCap, Home, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function QuickTracker() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"pip" | "kip" | "rutilahu">("pip");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/capaian/cek-pip?q=${encodeURIComponent(query.trim())}&kategori=${category}`);
  };

  return (
    <section id="quick-tracker" className="relative z-20 -mt-10 sm:-mt-12 mx-auto max-w-5xl px-4 sm:px-6">
      <div className="rounded-3xl border border-emerald-100 bg-white p-5 sm:p-7 shadow-xl shadow-slate-900/5 ring-1 ring-slate-900/5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Pusat Pengecekan Bantuan Warga
              </h2>
              <p className="text-xs text-slate-500">
                Periksa nama Anda/keluarga dalam SK Penerima Program Advokasi Dewan
              </p>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl text-xs font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => setCategory("pip")}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                category === "pip" ? "bg-white text-emerald-800 shadow-sm" : "hover:text-slate-900"
              }`}
            >
              PIP Sekolah
            </button>
            <button
              type="button"
              onClick={() => setCategory("kip")}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                category === "kip" ? "bg-white text-emerald-800 shadow-sm" : "hover:text-slate-900"
              }`}
            >
              KIP Kuliah
            </button>
            <button
              type="button"
              onClick={() => setCategory("rutilahu")}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                category === "rutilahu" ? "bg-white text-emerald-800 shadow-sm" : "hover:text-slate-900"
              }`}
            >
              Rutilahu
            </button>
          </div>
        </div>

        {/* Search Input Form */}
        <form onSubmit={handleSearch} className="mt-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari Nama Siswa atau NIK / Sekolah..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 py-3.5 pl-12 pr-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>
          <Button
            type="submit"
            size="lg"
            className="rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-8 shadow-sm cursor-pointer"
          >
            Cek Status
          </Button>
        </form>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/components/QuickTracker.test.tsx`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add components/sections/QuickTracker.tsx tests/components/QuickTracker.test.tsx
git commit -m "feat(quick-tracker): add interactive assistance verification search widget"
```

---

### Task 5: Komponen Bento 3 Pilar Pelayanan Publik

**Files:**
- Create: `components/sections/PillarsBento.tsx`
- Create: `tests/components/PillarsBento.test.tsx`

**Interfaces:**
- Consumes: `{ agregat?: { total: number; byKategori?: Record<string, number> } }`
- Produces: `<PillarsBento agregat={agregat} />`

- [ ] **Step 1: Write test in `tests/components/PillarsBento.test.tsx`**

```tsx
import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PillarsBento } from "@/components/sections/PillarsBento";

describe("PillarsBento component", () => {
  test("renders 3 pillars with titles and links", () => {
    render(<PillarsBento agregat={{ total: 5141 }} />);
    expect(screen.getByText(/Capaian Advokasi Dewan/i)).toBeDefined();
    expect(screen.getByText(/Relawan Bongsor/i)).toBeDefined();
    expect(screen.getByText(/Aspirasi Warga/i)).toBeDefined();
  });
});
```

- [ ] **Step 2: Run test to verify failure**

Run: `npx vitest run tests/components/PillarsBento.test.tsx`  
Expected: FAIL (module not found)

- [ ] **Step 3: Implement `components/sections/PillarsBento.tsx`**

```tsx
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Award, Ambulance, MessageSquareText, ArrowUpRight, CheckCircle2, Phone } from "lucide-react";

interface PillarsBentoProps {
  agregat?: {
    total?: number;
    byKategori?: Record<string, number>;
  };
}

export function PillarsBento({ agregat }: PillarsBentoProps) {
  const totalPenerima = agregat?.total || 5141;

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200/80">
      <Container>
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Tiga Jalan Pelayanan Publik
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Dari Aspirasi Jadi Realisasi Nyata
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Komitmen H. Soni Daniswara bersama Tim BANI MANTAP dan Relawan Bongsor untuk warga Bandung.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid gap-6 md:grid-cols-12">
          {/* Card 1 (Large - 7 cols) */}
          <div className="md:col-span-7 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-700">
                  <Award className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  Capaian Legislatif
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                Capaian Advokasi Dewan
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Advokasi beasiswa pendidikan, bedah rumah tidak layak huni (RUTILAHU), hingga pelatihan kewirausahaan dengan data penerima terbuka secara transparan.
              </p>

              {/* Mini Stats Pill */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-lg font-black text-emerald-700">4.000+</p>
                  <p className="text-[11px] font-medium text-slate-500">PIP SD - SMA</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-lg font-black text-amber-600">500+</p>
                  <p className="text-[11px] font-medium text-slate-500">KIP Kuliah</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-lg font-black text-slate-900">100+</p>
                  <p className="text-[11px] font-medium text-slate-500">Rutilahu & UMKM</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Total {totalPenerima.toLocaleString("id-ID")}+ Penerima Terverifikasi
              </span>
              <Link
                href="/capaian"
                className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 group-hover:translate-x-1 transition-transform"
              >
                <span>Lihat Data Lengkap</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 2 (5 cols) */}
          <div className="md:col-span-5 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-amber-50 text-amber-600">
                  <Ambulance className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800">
                  Sejak 2019
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                Relawan Bongsor
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Pendampingan pasien rumah sakit, advokasi BPJS bermasalah, dan layanan armada ambulans gratis siap siaga 24 jam untuk warga tanpa pungutan biaya.
              </p>

              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Ambulans Siaga Pengantaran Pasien</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Pendampingan Rujukan ke RSHS & RSUD</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-amber-800"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Hotline 24 Jam</span>
              </a>
              <Link
                href="/relawan-bongsor"
                className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 group-hover:translate-x-1 transition-transform"
              >
                <span>Pelajari Bongsor</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 3 (Full 12 cols banner) */}
          <div className="md:col-span-12 rounded-3xl border border-emerald-100 bg-gradient-to-r from-emerald-900 via-emerald-950 to-slate-950 p-8 text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <MessageSquareText className="w-4 h-4" />
                <span>Saluran Resmi Konstituen</span>
              </div>
              <h3 className="text-2xl font-bold text-white">
                Aspirasi Warga Ber-Tracking ID
              </h3>
              <p className="text-sm text-slate-300">
                Punya keluhan jalan rusak, lampu PJU mati, atau kendala sekolah? Sampaikan langsung kepada H. Soni Daniswara. Setiap laporan memiliki nomor tiket resmi yang dapat dipantau status penanganannya.
              </p>
            </div>

            <Link href="/aspirasi" className="shrink-0">
              <button className="rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-8 py-3.5 shadow-lg shadow-amber-500/20 text-sm cursor-pointer transition-transform active:scale-95">
                Kirim Aspirasi Sekarang
              </button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/components/PillarsBento.test.tsx`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add components/sections/PillarsBento.tsx tests/components/PillarsBento.test.tsx
git commit -m "feat(bento): implement 3 pillars bento grid with verification stats and hotlines"
```

---

### Task 6: Komponen Overview Dapil 5 & Emergency Banner

**Files:**
- Create: `components/sections/DapilOverview.tsx`
- Create: `components/sections/EmergencyBanner.tsx`
- Create: `tests/components/DapilOverview.test.tsx`

**Interfaces:**
- Produces: `<DapilOverview />` and `<EmergencyBanner />`

- [ ] **Step 1: Write test in `tests/components/DapilOverview.test.tsx`**

```tsx
import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { DapilOverview } from "@/components/sections/DapilOverview";
import { EmergencyBanner } from "@/components/sections/EmergencyBanner";

describe("DapilOverview & EmergencyBanner", () => {
  test("renders 4 subdistricts of Dapil 5", () => {
    render(<DapilOverview />);
    expect(screen.getByText(/Regol/i)).toBeDefined();
    expect(screen.getByText(/Astana Anyar/i)).toBeDefined();
    expect(screen.getByText(/Bojongloa Kaler/i)).toBeDefined();
    expect(screen.getByText(/Bojongloa Kidul/i)).toBeDefined();
  });

  test("renders emergency hotline banner", () => {
    render(<EmergencyBanner />);
    expect(screen.getByText(/Butuh Ambulans/i)).toBeDefined();
  });
});
```

- [ ] **Step 2: Run test to verify failure**

Run: `npx vitest run tests/components/DapilOverview.test.tsx`  
Expected: FAIL

- [ ] **Step 3: Implement `components/sections/DapilOverview.tsx`**

```tsx
import { Container } from "@/components/layout/Container";
import { MapPin, Users, CheckCircle } from "lucide-react";

const dapilKecamatan = [
  {
    nama: "Kecamatan Regol",
    kelurahan: "Ciseureuh, Ancol, Pasirluyu, Balonggede, Ciateul, Pungkur",
    penerima: "1.420+",
    fokus: "Beasiswa PIP & Pelatihan Wirausaha",
  },
  {
    nama: "Kecamatan Astana Anyar",
    kelurahan: "Cibadak, Karanganyar, Nyengseret, Panjunan, Pelindung Hewan",
    penerima: "1.280+",
    fokus: "Kesehatan, BPJS & Bedah Rumah",
  },
  {
    nama: "Kecamatan Bojongloa Kaler",
    kelurahan: "Babakan Asih, Babakan Tarogong, Jamika, Kopo, Suka Asih",
    penerima: "1.310+",
    fokus: "PIP Pendidikan & Bantuan Sosial",
  },
  {
    nama: "Kecamatan Bojongloa Kidul",
    kelurahan: "Cibaduyut, Cibaduyut Kidul, Cibaduyut Wetan, Kebon Lega, Mekarwangi",
    penerima: "1.131+",
    fokus: "Advokasi Sentra Sepatu & KIP Kuliah",
  },
];

export function DapilOverview() {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              Wilayah Pengabdian Dapil 5
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Cakupan Sebaran Manfaat
            </h2>
          </div>
          <p className="text-sm text-slate-500 max-w-md">
            Mencakup 4 kecamatan dan 23 kelurahan di Kota Bandung dengan realisasi program yang merata dan berkelanjutan.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dapilKecamatan.map((kec) => (
            <div
              key={kec.nama}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 hover:border-emerald-300 hover:bg-white hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-2 text-emerald-700 mb-3">
                <MapPin className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Kota Bandung</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{kec.nama}</h3>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed min-h-[3rem]">
                {kec.kelurahan}
              </p>

              <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-semibold text-slate-400">Realisasi</p>
                  <p className="text-base font-black text-emerald-700">{kec.penerima}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-white px-2 py-1 rounded-md border border-slate-200">
                  <CheckCircle className="w-3 h-3 text-emerald-600" />
                  Terverifikasi
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 4: Implement `components/sections/EmergencyBanner.tsx`**

```tsx
import { Container } from "@/components/layout/Container";
import { Phone, Ambulance, ShieldAlert } from "lucide-react";

export function EmergencyBanner() {
  return (
    <section className="py-12 bg-slate-900 text-white">
      <Container>
        <div className="rounded-3xl bg-gradient-to-r from-emerald-800 to-teal-900 p-8 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md text-amber-400 shrink-0">
              <Ambulance className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Butuh Ambulans atau Pendampingan Medis?
              </h3>
              <p className="mt-1 text-sm text-emerald-100 max-w-xl">
                Relawan Bongsor siaga membantu pengantaran pasien darurat di wilayah Dapil 5 dan sekitarnya tanpa biaya sepeser pun.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/6281234567890?text=Halo%20Relawan%20Bongsor%20BANI%20MANTAP,%20saya%20butuh%20layanan%20ambulans%20darurat"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-900 shadow-lg hover:bg-emerald-50 transition-colors"
          >
            <Phone className="w-4 h-4 text-emerald-700" />
            <span>Hubungi Hotline 24 Jam</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npx vitest run tests/components/DapilOverview.test.tsx`  
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add components/sections/DapilOverview.tsx components/sections/EmergencyBanner.tsx tests/components/DapilOverview.test.tsx
git commit -m "feat(sections): add dapil 5 district overview and 24-hour emergency banner"
```

---

### Task 7: Integrasi Komponen ke `app/(public)/page.tsx` & Verifikasi Sistem

**Files:**
- Modify: `app/(public)/page.tsx`
- Run: `npm run lint`
- Run: `npm run test`
- Run: `npm run build`

**Interfaces:**
- Consumes: All created sections (`Hero`, `QuickTracker`, `PillarsBento`, `DapilOverview`, `EmergencyBanner`, `getAgregat()`)
- Produces: Assembled new homepage

- [ ] **Step 1: Assemble `app/(public)/page.tsx`**

```tsx
import { Hero } from "@/components/sections/Hero";
import { QuickTracker } from "@/components/sections/QuickTracker";
import { PillarsBento } from "@/components/sections/PillarsBento";
import { DapilOverview } from "@/components/sections/DapilOverview";
import { EmergencyBanner } from "@/components/sections/EmergencyBanner";
import { getAgregat } from "@/lib/agregator";

export default async function HomePage() {
  const agregat = await getAgregat();

  return (
    <div className="flex flex-col">
      <Hero total={agregat.total} />
      <QuickTracker />
      <PillarsBento agregat={agregat} />
      <DapilOverview />
      <EmergencyBanner />
    </div>
  );
}
```

- [ ] **Step 2: Run all Vitest unit tests**

Run: `npm run test`  
Expected: All tests pass.

- [ ] **Step 3: Run Next.js production build check**

Run: `npm run build`  
Expected: Build succeeds with exit code 0.

- [ ] **Step 4: Commit**

```bash
git add app/\(public\)/page.tsx
git commit -m "feat(home): assemble revamped prestige beranda with full interactive suite"
```
