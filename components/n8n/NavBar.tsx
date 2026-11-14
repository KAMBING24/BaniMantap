"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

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

function aktif(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(href + "/");
}

export function NavBar() {
  const pathname = usePathname() || "/";

  // Tema tersimpan per pengunjung (bawaan: gelap). Skrip anti-kedip ada di layout.
  useEffect(() => {
    let saved = "dark";
    try {
      saved = localStorage.getItem("bm_theme") || "dark";
    } catch {}
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  function gantiTema() {
    const next =
      document.documentElement.getAttribute("data-theme") === "light"
        ? "dark"
        : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("bm_theme", next);
    } catch {}
    window.dispatchEvent(new CustomEvent("bm-theme", { detail: next }));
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
            className="theme-toggle-btn"
            aria-label="Ganti Tema Warna"
            onClick={gantiTema}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          </button>
        </div>
      </header>

      {/* HP: menu pindah ke tab bar bawah (terjangkau jempol, semua menu terlihat tanpa geser) */}
      <nav className="bottom-nav" aria-label="Navigasi Utama (seluler)">
        {MENU.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className={`bottom-nav-btn${aktif(pathname, m.href) ? " active" : ""}`}
            aria-current={aktif(pathname, m.href) ? "page" : undefined}
          >
            {m.icon}
            <span>{m.pendek}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
