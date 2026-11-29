"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const ICON = {
  width: 15,
  height: 15,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const MENU = [
  {
    href: "/",
    label: "BERANDA",
    pendek: "BERANDA",
    icon: (
      <svg {...ICON}>
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    href: "/profil",
    label: "PROFIL",
    pendek: "PROFIL",
    icon: (
      <svg {...ICON}>
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    href: "/capaian",
    label: "CAPAIAN",
    pendek: "CAPAIAN",
    icon: (
      <svg {...ICON}>
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
  {
    href: "/cek-nik",
    label: "CEK NIK",
    pendek: "CEK NIK",
    icon: (
      <svg {...ICON}>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    href: "/berita",
    label: "BERITA & AKSI",
    pendek: "BERITA",
    icon: (
      <svg {...ICON}>
        <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
        <path d="M18 14h-8" />
        <path d="M15 18h-5" />
        <path d="M10 6h8v4h-8V6Z" />
      </svg>
    ),
  },
  {
    href: "/aspirasi",
    label: "ASPIRASI",
    pendek: "ASPIRASI",
    icon: (
      <svg {...ICON}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

/** Pasang tema di <html> (+ warna bilah browser) dan simpan pilihan; beri tahu komponen lain (mis. peta). */
function terapkanTema(t: "light" | "dark", simpan: boolean) {
  const root = document.documentElement;
  root.setAttribute("data-theme", t);
  root.style.colorScheme = t;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "light" ? "#fbf7ef" : "#15171a");
  if (simpan) {
    try {
      localStorage.setItem("bm_theme", t);
    } catch {}
    window.dispatchEvent(new CustomEvent("bm-theme", { detail: t }));
  }
}

function aktif(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(href + "/");
}

export function NavBar() {
  const pathname = usePathname() || "/";

  // Tema tersimpan per pengunjung (bawaan: terang). Skrip anti-kedip ada di root layout.
  const [tema, setTema] = useState<"light" | "dark">("light");
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("bm_theme");
    } catch {}
    const t = saved === "dark" ? "dark" : "light";
    terapkanTema(t, false);
    setTema(t);
  }, []);

  // Ganti tema dengan efek lingkaran yang membesar dari tombol (View Transitions API, GPU).
  // Browser tanpa dukungan / reduced-motion: langsung berganti tanpa animasi.
  function gantiTema(e: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.round(r.left + r.width / 2);
    const y = Math.round(r.top + r.height / 2);
    const jari = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-r", `${jari}px`);
    if (e.detail > 0) e.currentTarget.blur(); // klik/sentuh: jangan tinggalkan cincin fokus

    const hemat = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
    const selesai = () => {
      root.classList.remove("vt-switching");
      setTema(next);
    };
    root.classList.add("vt-switching");
    if (!doc.startViewTransition || hemat) {
      terapkanTema(next, true);
      requestAnimationFrame(() => requestAnimationFrame(selesai));
      return;
    }
    doc.startViewTransition(() => terapkanTema(next, true)).finished.catch(() => {}).finally(selesai);
  }

  return (
    <>
      <header className="navbar">
        <div className="nav-container">
          <Link
            href="/"
            className="nav-brand"
            style={{ textDecoration: "none" }}
          >
            <div className="brand-text-wrap">
              <span className="brand-title">BANI MANTAP</span>
              <span className="brand-subtitle">BARAYA SONI MANTAP</span>
            </div>
          </Link>

          <nav className="nav-tabs" aria-label="Navigasi Utama">
            {MENU.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className={`nav-tab-btn${aktif(pathname, m.href) ? " active" : ""}`}
                aria-current={aktif(pathname, m.href) ? "page" : undefined}
              >
                {m.icon}
                {m.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="theme-toggle-btn theme-toggle-guard"
            aria-pressed={tema === "light"}
            aria-label={tema === "light" ? "Mode Terang aktif — klik untuk beralih ke Mode Gelap" : "Mode Gelap aktif — klik untuk beralih ke Mode Terang"}
            title={tema === "light" ? "Mode Terang (klik ke Mode Gelap)" : "Mode Gelap (klik ke Mode Terang)"}
            onClick={gantiTema}
          >
            {/* Bulan sabit ⇄ matahari: piringan mengecil, potongan bulan bergeser keluar, sinar mekar */}
            <svg className="theme-icon-svg theme-toggle-guard" width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
              <g className="sun-moon-disk theme-toggle-guard">
                <circle className="theme-toggle-guard" cx="12" cy="12" r="7.5" fill="currentColor" />
                <circle className="moon-cutout theme-toggle-guard" cx="16.8" cy="8.2" r="6.8" fill="var(--tema-btn-bg)" />
              </g>
              <g className="sun-beams theme-toggle-guard" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="12" y1="1.5" x2="12" y2="3.8" />
                <line x1="12" y1="20.2" x2="12" y2="22.5" />
                <line x1="4.58" y1="4.58" x2="6.2" y2="6.2" />
                <line x1="17.8" y1="17.8" x2="19.42" y2="19.42" />
                <line x1="1.5" y1="12" x2="3.8" y2="12" />
                <line x1="20.2" y1="12" x2="22.5" y2="12" />
                <line x1="4.58" y1="19.42" x2="6.2" y2="17.8" />
                <line x1="17.8" y1="6.2" x2="19.42" y2="4.58" />
              </g>
            </svg>
          </button>
        </div>
      </header>

      {/* HP (≤768px): dock mengambang (gaya web statis) — tombol aktif melebar berlabel, sisanya ikon.
          Di luar <header>: backdrop-filter header akan mengunci position:fixed. */}
      <nav className="mobile-bottom-dock" aria-label="Navigasi Utama (seluler)">
        {MENU.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className={`nav-tab-btn${aktif(pathname, m.href) ? " active" : ""}`}
            aria-current={aktif(pathname, m.href) ? "page" : undefined}
            aria-label={m.label}
          >
            {m.icon}
            <span className="dock-tab-label">{m.pendek}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
