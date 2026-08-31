"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

// FULL Lando Norris style — immersive, not half-half. Colors adapted to BANI MANTAP (emerald/teal, not lime)
export function HeroLando({ total = 5141 }: { total?: number }) {
  return (
    <section className="relative flex min-h-[92vh] flex-col overflow-hidden bg-stone-950 text-white lg:min-h-[94vh]">
      {/* Watermark huge text behind photo */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none">
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="flex flex-col items-center leading-none">
          <span className="font-black tracking-[-0.05em] text-[26vw] lg:text-[16vw] text-white/[0.035]">SONI</span>
          <span className=" -mt-6 font-black tracking-[-0.05em] text-[26vw] lg:text-[16vw] text-transparent lg:-mt-12" style={{ WebkitTextStroke: "1.2px rgba(255,255,255,0.07)" }}>
            MANTAP
          </span>
        </motion.div>
      </div>

      {/* Gradient washes — adapted emerald/teal */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-950/40 to-stone-950" />
      <div className="pointer-events-none absolute -top-28 right-0 h-[560px] w-[560px] rounded-full bg-emerald-600/18 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-teal-500/10 blur-[100px]" />

      {/* Top bar — like Lando's mclaren since 2019 */}
      <div className="relative flex items-center justify-between px-6 py-4 text-xs tracking-widest text-white/40 lg:px-8">
        <span className="hidden lg:block">PKB • DAPIL 5 — BOJONGLOA KALER • ASTANA ANYAR • REGOL</span>
        <span className="lg:hidden">PKB • DAPIL 5</span>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/70 backdrop-blur">DPRD KOTA BANDUNG • SINCE 2024</span>
      </div>

      {/* Center photo — FULL foreground like Lando cutout */}
      <div className="relative flex flex-1 items-end justify-center">
        <motion.img
          initial={{ y: 30, opacity: 0, scale: 0.97 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          src="/images/soni-hero.png"
          alt="H. Soni Daniswara"
          className="h-[58vh] w-auto max-w-[92vw] object-contain object-bottom drop-shadow-[0_24px_64px_rgba(0,0,0,0.7)] lg:h-[74vh] lg:max-w-none"
          onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
        />

        {/* Left quote — absolute like Lando's redefining text */}
        <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="absolute bottom-6 left-6 hidden max-w-[340px] lg:block">
          <div className="border-l-2 border-emerald-500 pl-4">
            <div className="text-sm font-medium leading-snug text-white">“Tetap semangat dan berjuang — masalah sosial tidak bisa diselesaikan satu pihak.”</div>
            <div className="mt-1 text-xs text-white/50">— Audiensi Bongsor, 7 Jan 2025 • Paripurna</div>
          </div>
          <div className="mt-4 flex gap-2">
            <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">Komisi IV</span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-zinc-900">Ketua Badan Kehormatan</span>
          </div>
        </motion.div>

        {/* Right next info — like Lando Next Race */}
        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.65 }} className="absolute bottom-6 right-6 hidden text-right lg:block">
          <div className="text-xs tracking-widest text-white/40">NEXT ASPIRASI</div>
          <div className="text-lg font-black tracking-tight text-white">BONGSOR</div>
          <div className="text-xs text-white/60">Bojongloa Kaler • by name by address</div>
        </motion.div>
      </div>

      {/* Title overlay — big like LANDO NORRIS, centered bottom over photo */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="pointer-events-none absolute bottom-[11vh] left-1/2 flex w-full -translate-x-1/2 flex-col items-center px-6 text-center lg:bottom-[14vh]">
        <h1 className="font-black tracking-tight">
          <span className="block text-5xl lg:text-7xl">H. SONI</span>
          <span className="block bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400 bg-clip-text text-5xl text-transparent lg:text-7xl">DANISWARA</span>
        </h1>
        <div className="mt-2 text-sm tracking-[0.2em] text-white/50">BARAYA SONI MANTAP • DEKET, TERBUKTI, TERPERCAYA</div>
      </motion.div>

      {/* Bottom action bar — full width like Lando footer */}
      <div className="relative border-t border-white/10 bg-black/30 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-6 text-xs">
            <div className="text-center">
              <div className="text-lg font-black text-white">{total.toLocaleString("id-ID")}+</div>
              <div className="text-[11px] tracking-wide text-white/50">PENERIMA • BY SK</div>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div className="text-center">
              <div className="text-lg font-black text-white">9.362</div>
              <div className="text-[11px] tracking-wide text-white/50">SUARA TERBANYAK</div>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div className="text-center">
              <div className="text-lg font-black text-white">Ribuan</div>
              <div className="text-[11px] tracking-wide text-white/50">TERDAMPINGI</div>
            </div>
          </div>
          <div className="flex gap-3">
            <Link href="/capaian/cek-pip" className="flex-1 lg:flex-none">
              <Button className="w-full rounded-full bg-emerald-600 px-8 hover:bg-emerald-700 lg:w-auto">Cek PIP / KIP →</Button>
            </Link>
            <Link href="/aspirasi" className="flex-1 lg:flex-none">
              <Button variant="outline" className="w-full rounded-full border-white/20 bg-white/5 text-white hover:bg-white hover:text-zinc-900 lg:w-auto">
                Lapor Aspirasi
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
