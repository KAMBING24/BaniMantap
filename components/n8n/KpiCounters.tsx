"use client";

import { useEffect } from "react";

/**
 * Menganimasikan angka `.kpi-counter[data-target]` saat terlihat di layar
 * (porting initAnimatedCounters dari web N8N). Taruh sekali di halaman yang memakainya.
 */
export function KpiCounters() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".kpi-counter[data-target]"));
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const tampil = (el: HTMLElement, n: number) => {
      el.textContent = n.toLocaleString("id-ID") + (el.dataset.suffix || "");
    };
    // Satu animasi aktif per angka; dibatalkan bila angka keluar layar sebelum selesai
    const jalan = new Map<HTMLElement, number>();
    const animate = (el: HTMLElement) => {
      const end = parseInt(el.dataset.target || "0", 10);
      if (reduce) return tampil(el, end);
      cancelAnimationFrame(jalan.get(el) ?? 0);
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / 1600, 1);
        tampil(el, Math.floor((1 - Math.pow(1 - p, 3)) * end));
        if (p < 1) jalan.set(el, requestAnimationFrame(step));
        else {
          tampil(el, end);
          jalan.delete(el);
        }
      };
      jalan.set(el, requestAnimationFrame(step));
    };
    // Berulang: setiap kali kartu masuk layar lagi, angka dihitung ulang dari 0
    const terlihat = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const el = e.target as HTMLElement;
          if (e.isIntersecting && !terlihat.has(el)) {
            terlihat.add(el);
            animate(el);
          } else if (!e.isIntersecting && terlihat.has(el)) {
            terlihat.delete(el);
            cancelAnimationFrame(jalan.get(el) ?? 0);
            jalan.delete(el);
          }
        }),
      { threshold: 0.2 },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      jalan.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);
  return null;
}
