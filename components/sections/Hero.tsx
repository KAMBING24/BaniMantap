"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShieldCheck, HeartHandshake, ArrowRight } from "lucide-react";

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
