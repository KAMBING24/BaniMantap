"use client";

import { useEffect } from "react";
import type { SorotanPeta } from "./dapil-map";

// Muat skrip vendor (MapLibre & Lucide versi lokal, sama dengan web N8N) satu kali saja
function muatSkrip(src: string, siap: () => boolean): Promise<void> {
  if (siap()) return Promise.resolve();
  const ada = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
  return new Promise((resolve, reject) => {
    const el = ada || Object.assign(document.createElement("script"), { src, async: true });
    el.addEventListener("load", () => resolve(), { once: true });
    el.addEventListener("error", () => reject(new Error(`gagal memuat ${src}`)), { once: true });
    if (!ada) document.head.appendChild(el);
  });
}

function muatCss(href: string) {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = href;
  document.head.appendChild(l);
}

/** Menjalankan peta Dapil 5 pada elemen #real-dapil-map & #region-detail-display di halaman. */
export function PetaDapil({ sorotan }: { sorotan: SorotanPeta }) {
  useEffect(() => {
    let batal = false;
    let bersihkan: (() => void) | undefined;
    const w = window as unknown as { maplibregl?: unknown; lucide?: unknown };
    muatCss("/vendor/maplibre-gl.css");
    Promise.all([muatSkrip("/vendor/maplibre-gl.js", () => !!w.maplibregl), muatSkrip("/vendor/lucide.min.js", () => !!w.lucide)])
      .then(() => import("./dapil-map.js"))
      .then((mod) => {
        if (!batal) bersihkan = mod.initDapilMap(w.maplibregl, sorotan);
      })
      .catch((e) => {
        const el = document.getElementById("real-dapil-map");
        if (el) el.innerHTML = '<div style="padding:24px;color:var(--text-muted);font-family:var(--font-mono)">[SISTEM] Peta gagal dimuat. Muat ulang halaman.</div>';
        console.error("[peta]", e);
      });
    return () => {
      batal = true;
      bersihkan?.();
    };
  }, [sorotan]);
  return null;
}

/** Filter kartu program (porting initCapaianFilters). */
export function FilterProgram() {
  useEffect(() => {
    const btns = Array.from(document.querySelectorAll<HTMLButtonElement>(".filter-btn"));
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".program-card"));
    const handlers = btns.map((btn) => {
      const h = () => {
        btns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const f = btn.dataset.filter;
        cards.forEach((c) => (c.style.display = f === "all" || c.dataset.category === f ? "flex" : "none"));
      };
      btn.addEventListener("click", h);
      return h;
    });
    return () => btns.forEach((b, i) => b.removeEventListener("click", handlers[i]));
  }, []);
  return null;
}
