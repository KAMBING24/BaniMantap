"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

// Lando Norris-inspired hero: huge watermark text + cutout photo foreground + racing editorial
export function HeroLando({ total = 5141 }: { total?: number }) {
  return (
    <section className="relative overflow-hidden bg-stone-950 text-white">
      {/* Background watermark — giant bold text like LANDO NORRIS */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-center overflow-hidden select-none">
        <motion.div initial={{ x: -80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.9 }} className="leading-none">
          <div className="whitespace-nowrap font-black tracking-[-0.04em] text-[22vw] lg:text-[14vw] text-white/[0.04]">SONI</div>
          <div className="whitespace-nowrap font-black tracking-[-0.04em] text-[22vw] lg:text-[14vw] text-transparent" style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.08)" }}>
            MANTAP
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="absolute left-6 top-24 hidden flex-col gap-2 lg:flex">
          <div className="h-12 w-px bg-white/20" />
          <div className="writing-vertical text-[10px] tracking-[0.3em] text-white/40" style={{ writingMode: "vertical-rl" }}>
            DPRD KOTA BANDUNG • SINCE 2024
          </div>
        </motion.div>
      </div>

      {/* Gradient orbs */}
      <div className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-emerald-600/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[90px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-0 px-6 lg:grid-cols-12 lg:px-8">
        {/* Left copy */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="order-2 flex flex-col justify-center py-8 lg:order-1 lg:col-span-5 lg:py-16">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold tracking-wide text-emerald-300 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /> BARAYA SONI MANTAP • DAPIL 5
          </div>
          <h1 className="mt-4 font-black tracking-tight">
            <span className="block text-4xl lg:text-5xl">H. SONI</span>
            <span className="block bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-4xl text-transparent lg:text-5xl">DANISWARA</span>
            <span className="mt-2 block text-lg font-medium tracking-wide text-white/60">Deket, Terbukti, Terpercaya</span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
            Wargi Bandung — cek <b className="text-white">PIP 2.391</b>, <b className="text-white">KIP Kuliah</b>, <b className="text-white">RUTILAHU 977</b> & pendampingan <b className="text-white">Relawan Bongsor</b>. Bukan janji, ada SK — by name by address.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/capaian/cek-pip">
              <Button size="lg" className="w-full rounded-full bg-emerald-600 px-8 hover:bg-emerald-700 sm:w-auto">
                Cek PIP / KIP Kamu →
              </Button>
            </Link>
            <Link href="/aspirasi">
              <Button variant="outline" size="lg" className="w-full rounded-full border-white/20 bg-white/5 text-white hover:bg-white hover:text-zinc-900 sm:w-auto">
                Lapor Aspirasi
              </Button>
            </Link>
          </div>

          {/* Stats like Lando's next race pill */}
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { k: `${total.toLocaleString("id-ID")}+`, v: "Penerima", s: "2024–2026 • SK" },
              { k: "9.362", v: "Suara", s: "Terbanyak Dapil 5" },
              { k: "Ribuan", v: "Terdampingi", s: "Bongsor 2019" },
            ].map((stat) => (
              <div key={stat.v} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center backdrop-blur">
                <div className="text-lg font-black text-white">{stat.k}</div>
                <div className="text-xs font-semibold text-white/80">{stat.v}</div>
                <div className="text-[10px] text-white/40">{stat.s}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Center photo — cutout foreground like Lando */}
        <div className="order-1 relative flex min-h-[420px] items-end justify-center lg:order-2 lg:col-span-7 lg:min-h-[72vh]">
          {/* Placeholder silhouette — replace with <img src="/images/soni-hero.png" /> */}
          <motion.div initial={{ y: 40, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }} className="relative flex h-[420px] w-full max-w-[560px] items-end justify-center lg:h-[560px]">
            {/* Photo slot */}
            <div className="relative flex h-full w-full items-end justify-center">
              {/* Dashed placeholder — ganti dengan foto */}
              <div className="flex h-[92%] w-[78%] flex-col items-center justify-center rounded-t-[32px] border-2 border-dashed border-white/15 bg-gradient-to-b from-white/8 to-transparent p-6 text-center backdrop-blur">
                <div className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/60">Foto H. Soni akan di sini</div>
                <div className="mt-2 text-sm font-medium text-white/80">Upload ke</div>
                <div className="font-mono text-xs text-emerald-300">public/images/soni-hero.png</div>
                <div className="mt-3 text-xs text-white/40">Rekomendasi: PNG cutout 1200×1600, tanpa background, pose 3/4 badan</div>
                <div className="mt-4 h-24 w-24 rounded-full bg-white/5" />
              </div>

              {/* Actual image (hidden until file exists) — will show over placeholder */}
              {/* eslint-disable @next/next/no-img-element */}
              <img
                src="/images/soni-hero.png"
                alt="H. Soni Daniswara"
                className="absolute bottom-0 h-[96%] w-auto object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.5)]"
                onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
              />
            </div>

            {/* Floating badges like Lando's helmet */}
            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.7 }} className="absolute bottom-12 right-0 hidden rounded-2xl border border-white/10 bg-white p-3 shadow-xl lg:block">
              <div className="text-xs font-bold text-zinc-900">Komisi IV</div>
              <div className="text-xs text-stone-500">Pendidikan • Kesehatan</div>
            </motion.div>
            <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.8 }} className="absolute bottom-28 left-0 hidden rounded-2xl border border-white/10 bg-white p-3 shadow-xl lg:block">
              <div className="text-xs font-bold text-zinc-900">Ketua Badan Kehormatan</div>
              <div className="text-xs text-stone-500">Etika & Disiplin Dewan</div>
            </motion.div>
          </motion.div>

          {/* Bottom bar like Lando's "Next Race" */}
          <div className="absolute bottom-0 left-0 right-0 hidden border-t border-white/10 bg-black/40 backdrop-blur lg:flex">
            <div className="flex flex-1 items-center justify-between px-6 py-3 text-xs">
              <span className="tracking-widest text-white/50">NEXT ASPIRASI</span>
              <span className="font-semibold text-white">Audiensi Bongsor • 7 Jan 2025 • Paripurna</span>
              <span className="rounded-full bg-white px-3 py-1 font-bold text-zinc-900">DAPIL 5</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile dapil pill */}
      <div className="mx-auto flex max-w-7xl items-center justify-between border-t border-white/10 bg-black/20 px-6 py-3 text-xs backdrop-blur lg:hidden">
        <span className="text-white/50">DAPIL 5</span>
        <span className="font-medium text-white">Bojongloa Kaler • Astana Anyar • Regol</span>
      </div>
    </section>
  );
}
