"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Animasi masuk/keluar saat digulir — berulang dan mengikuti arah gulir.
 *
 * - Gulir ke bawah: elemen naik dari bawah saat masuk, dan bergeser ke atas sambil memudar saat keluar.
 * - Gulir balik ke atas: elemen turun dari atas saat masuk lagi, keluar lewat bawah.
 * - Ringan: SATU IntersectionObserver untuk semua elemen, hanya opacity + transform (tanpa layout).
 * - Tanpa kedip: elemen yang sudah terlihat saat halaman dibuka langsung tampil (tidak disembunyikan dulu).
 * - prefers-reduced-motion: tidak ada animasi sama sekali.
 */

// Blok yang dianimasikan. Jika ada yang bersarang, hanya yang terluar dipakai (kartu bergerak utuh).
const TARGET = [
  ".hero-badge-row",
  ".hero-headline",
  ".hero-description",
  ".hero-cta-group",
  ".hero-figure-container",
  ".b-hero-teks > *",
  ".b-foto-wrap",
  ".b-strip-kepala",
  ".b-strip-item",
  ".b-angka-grid > li",
  ".b-kartu",
  ".section-header-tag",
  ".kpi-card",
  ".capaian-ringkas > *",
  ".filter-tabs-row",
  ".program-card",
  ".mapcn-card",
  ".feed-card",
  ".berita-filter-row",
  ".narrative-block",
  ".timeline-item",
  ".profile-sticky-card",
  ".verified-card",
  ".unverified-card",
  ".search-terminal-box",
  ".swiss-service-card",
  ".swiss-spec-item",
  ".role-box",
  ".bm-reel-side-item",
  "#aspirasi-form > .form-group",
  "#aspirasi-form > .pilihan-group",
  "#aspirasi-form > button",
  ".site-footer > *",
].join(",");

// Jangan pernah dianimasikan (posisi fixed, dialog, kontrol peta)
const LARANGAN = ".berita-modal, .mobile-bottom-dock, .navbar, .maplibregl-map";

const TAMPIL = "gulir-tampil";

export function AnimasiGulir() {
  const pathname = usePathname();

  useEffect(() => {
    const html = document.documentElement;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    // Transisi halaman: konten utama muncul halus setiap pindah halaman
    const main = document.querySelector<HTMLElement>("main.main-content");
    if (main) {
      main.classList.remove("halaman-masuk");
      void main.offsetWidth; // mulai ulang animasi
      main.classList.add("halaman-masuk");
    }

    const terpantau = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        const tinggiLayar = window.innerHeight;
        for (const e of entries) {
          const el = e.target as HTMLElement;
          const r = e.boundingClientRect;
          const ih = e.intersectionRect.height;
          const tampil = el.classList.contains(TAMPIL);
          // Histeresis: masuk saat cukup terlihat, keluar saat hampir hilang (tidak berkedip di tepi layar)
          const masuk = e.isIntersecting && (e.intersectionRatio >= 0.12 || ih >= 140);
          const keluar = !e.isIntersecting || (e.intersectionRatio <= 0.04 && ih < 60);

          if (!tampil && masuk) {
            // Datang dari sisi mana? Atur arah tanpa transisi (elemen masih transparan), lalu animasikan masuk
            // Menyembul di tepi bawah → datang dari bawah (gulir ke bawah); tepi atas → dari atas (gulir balik)
            const dari = r.bottom > tinggiLayar ? "bawah" : r.top < 0 ? "atas" : r.top < tinggiLayar / 2 ? "atas" : "bawah";
            if (el.dataset.gulir !== dari) {
              el.style.transition = "none";
              el.dataset.gulir = dari;
              void el.offsetWidth;
              el.style.transition = "";
            }
            el.classList.add(TAMPIL);
          } else if (tampil && keluar) {
            // Keluar lewat atas (gulir ke bawah) atau lewat bawah (gulir ke atas)
            el.dataset.gulir = r.top < 0 ? "atas" : "bawah";
            el.classList.remove(TAMPIL);
          }
        }
      },
      { threshold: [0, 0.04, 0.12, 0.2] },
    );

    function pindai(awal: boolean) {
      const kandidat = Array.from(document.querySelectorAll<HTMLElement>(TARGET)).filter((el) => !el.closest(LARANGAN));
      const set = new Set(kandidat);
      // Hanya blok terluar
      const target = kandidat.filter((el) => {
        for (let p = el.parentElement; p; p = p.parentElement) if (set.has(p)) return false;
        return true;
      });

      // Jeda bertingkat untuk saudara dalam satu grid (maks. 5 langkah supaya tidak terasa lambat)
      const urutan = new Map<Element, number>();
      for (const el of target) {
        if (terpantau.has(el)) continue;
        const induk = el.parentElement;
        const i = induk ? urutan.get(induk) ?? 0 : 0;
        if (induk) urutan.set(induk, i + 1);
        el.style.setProperty("--gulir-i", String(Math.min(i, 5)));

        const r = el.getBoundingClientRect();
        const terlihat = r.top < window.innerHeight && r.bottom > 0;
        el.dataset.gulir = r.top < 0 ? "atas" : "bawah";
        // Saat halaman baru dibuka, yang sudah terlihat langsung tampil (tanpa kedip)
        if (terlihat && awal) el.classList.add(TAMPIL);
        el.classList.add("gulir");
        terpantau.add(el);
        io.observe(el);
      }
    }

    html.classList.add("gulir-aktif");
    pindai(true);

    // Konten yang muncul belakangan (filter berita, hasil cek NIK, dll.)
    let jadwal = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(jadwal);
      jadwal = requestAnimationFrame(() => pindai(false));
    });
    if (main) mo.observe(main, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(jadwal);
    };
  }, [pathname]);

  return null;
}
