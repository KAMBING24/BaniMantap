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
    const animate = (el: HTMLElement) => {
      const end = parseInt(el.dataset.target || "0", 10);
      if (reduce) return tampil(el, end);
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / 1600, 1);
        tampil(el, Math.floor((1 - Math.pow(1 - p, 3)) * end));
        if (p < 1) requestAnimationFrame(step);
        else tampil(el, end);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animate(e.target as HTMLElement);
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.2 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
