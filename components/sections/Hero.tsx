"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ShieldCheck, HeartHandshake, ArrowRight, Award, CheckCircle2 } from "lucide-react";

export function Hero({ total = 5141 }: { total?: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden hero-mesh-gradient text-white pt-10 pb-20 lg:pt-16 lg:pb-32">
      {/* Decorative ambient lighting & background glow */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-10 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 right-10 h-72 w-72 rounded-full bg-emerald-600/10 blur-2xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Kolom Teks (7 cols) with Staggered Entrance */}
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.12, delayChildren: 0.05 },
              },
            }}
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/60 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 shadow-sm backdrop-blur-md"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Fraksi PKB · Dapil 5 Kota Bandung</span>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="space-y-2"
            >
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white leading-tight">
                H. Soni Daniswara
              </h1>
              <p className="text-base sm:text-lg font-medium text-emerald-200/90 leading-snug">
                Ketua Badan Kehormatan · Komisi IV DPRD Kota Bandung (2024–2029)
              </p>
            </motion.div>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed"
            >
              Mengabdi dengan bukti, bukan janji. Menyalurkan beasiswa pendidikan terverifikasi, pendampingan kesehatan gratis dengan armada ambulans, dan mendengar langsung suara warga.
            </motion.p>

            {/* KPI Counter Card with Fluid Animated Counters */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="grid grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/15 bg-white/5 p-4 text-center backdrop-blur-md shadow-inner max-w-lg"
            >
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-black text-amber-400">
                  <AnimatedCounter value={total} suffix="+" />
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Penerima SK
                </div>
              </div>
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-black text-white">
                  <AnimatedCounter value={9362} />
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Suara Sah
                </div>
              </div>
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">
                  <AnimatedCounter value={2019} />
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Bongsor
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="flex flex-wrap gap-3 pt-2"
            >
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
            </motion.div>
          </motion.div>

          {/* Kolom Visual (5 cols) - Masterpiece Interactive Portrait Frame */}
          <div className="lg:col-span-5 relative flex justify-center items-end">
            {/* Concentric Ambient Light Rings */}
            <div className="absolute inset-0 m-auto h-80 w-80 sm:h-[420px] sm:w-[420px] rounded-full bg-gradient-to-tr from-emerald-600/30 via-emerald-400/10 to-transparent blur-3xl transition-transform duration-700 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-amber-500/15 blur-2xl pointer-events-none" />

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.015 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="relative z-10 w-full max-w-[420px] cursor-pointer group select-none will-change-transform"
            >
              {/* Architectural Backdrop Arch with Glowing Sheen */}
              <div className="absolute inset-x-4 top-8 bottom-0 rounded-t-[3.5rem] rounded-b-3xl border border-emerald-400/25 bg-gradient-to-b from-emerald-500/10 via-emerald-950/40 to-transparent backdrop-blur-sm -z-10 shadow-2xl transition-all duration-500 group-hover:border-amber-400/50 group-hover:shadow-[0_20px_50px_rgba(4,120,87,0.35)] group-hover:bg-gradient-to-b group-hover:from-emerald-500/20 group-hover:via-emerald-950/60 group-hover:to-transparent">
                {/* Radial Light Reflection on Hover */}
                <div className="absolute inset-0 rounded-t-[3.5rem] rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-400/15 via-transparent to-transparent pointer-events-none" />

                {/* Decorative Inner Arch Header Highlight */}
                <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent group-hover:via-amber-400/80 transition-colors" />
                <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                  <div className="h-1 w-1 rounded-full bg-amber-400 group-hover:scale-125 transition-transform" />
                  <div className="h-1.5 w-6 rounded-full bg-emerald-400/40 group-hover:bg-amber-400/60 transition-colors" />
                  <div className="h-1 w-1 rounded-full bg-amber-400 group-hover:scale-125 transition-transform" />
                </div>
              </div>

              {/* Portrait Image with Smooth Bottom Gradient Fade Mask & Micro-Zoom on Hover */}
              <div
                className="relative overflow-hidden pt-4 pb-2"
                style={{
                  maskImage: "linear-gradient(to bottom, black 65%, rgba(0,0,0,0.4) 85%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 65%, rgba(0,0,0,0.4) 85%, transparent 100%)",
                }}
              >
                <Image
                  src="/images/soni-hero.png"
                  alt="H. Soni Daniswara, DPRD Kota Bandung"
                  width={440}
                  height={510}
                  priority
                  className="mx-auto h-[400px] sm:h-[480px] lg:h-[510px] w-auto object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform duration-500 ease-out will-change-transform"
                />
              </div>

              {/* Glowing Base Pedestal Bar */}
              <div className="absolute -bottom-1 inset-x-10 h-1.5 bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent blur-sm -z-5 group-hover:via-amber-400/70 transition-colors duration-500" />

              {/* Floating Badge 1 (Top Right) */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: 25, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -top-1 -right-2 sm:-right-4 rounded-2xl border border-white/20 bg-slate-900/90 p-3 shadow-2xl backdrop-blur-xl text-xs ring-1 ring-white/10 group-hover:-translate-y-1.5 group-hover:scale-105 group-hover:border-emerald-400/40 transition-all duration-300"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 group-hover:bg-emerald-500/30 transition-colors">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <p className="font-bold text-white">100% Terverifikasi</p>
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium">By Name By Address (SK)</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge 2 (Bottom Left) */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: -25, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-8 -left-3 sm:-left-6 rounded-2xl border border-white/20 bg-slate-900/90 p-3 shadow-2xl backdrop-blur-xl text-xs ring-1 ring-white/10 group-hover:translate-y-1.5 group-hover:scale-105 group-hover:border-amber-400/40 transition-all duration-300"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 group-hover:bg-amber-500/30 transition-colors">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Relawan Bongsor</p>
                    <p className="text-[10px] text-amber-300/80 font-medium">Siaga Ambulans Gratis 24 Jam</p>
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
