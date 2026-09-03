"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ShieldCheck, Award, ArrowRight, FileCheck, Building } from "lucide-react";

export function Hero({ total = 5141 }: { total?: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden hero-mesh-gradient pt-28 sm:pt-36 pb-20 sm:pb-24 text-white border-b border-emerald-900/60">
      {/* Subtle Classical Architectural Grid Lines */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Kolom Teks: Editorial Dignity (7 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1, delayChildren: 0.05 },
              },
            }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Institutional Seal Badge */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="inline-flex items-center gap-2.5 rounded-lg border border-amber-400/30 bg-emerald-950/80 px-3.5 py-1.5 text-xs font-semibold text-amber-200/90 shadow-sm backdrop-blur-md"
            >
              <Building className="w-3.5 h-3.5 text-amber-400" />
              <span className="tracking-wide uppercase text-[11px] font-bold">
                Fraksi PKB · DPRD Kota Bandung (Dapil 5)
              </span>
            </motion.div>

            {/* Editorial Serif Statement */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
              className="space-y-3"
            >
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-[1.12]">
                Mengabdi dengan Integritas, Hadir Membawa Bukti Nyata.
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-medium text-emerald-200/90">
                <span className="font-bold text-white tracking-wide">H. Soni Daniswara, S.E.</span>
                <span className="text-amber-400/80">·</span>
                <span>Ketua Badan Kehormatan DPRD Kota Bandung</span>
              </div>
            </motion.div>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed font-normal"
            >
              Komitmen keterbukaan publik dari parlemen untuk masyarakat Bojongloa Kaler, Astana Anyar, dan Regol. Penyaluran beasiswa PIP/KIP Kuliah terverifikasi dan layanan ambulans gratis 24 jam.
            </motion.p>

            {/* Public Accountability Ledger KPI Card */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
              className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/15 bg-black/25 p-4 text-center backdrop-blur-md shadow-lg max-w-lg"
            >
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-black text-amber-400 tabular-nums">
                  <AnimatedCounter value={total} suffix="+" />
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Penerima SK
                </div>
              </div>
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-black text-white tabular-nums">
                  <AnimatedCounter value={9362} />
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Suara Sah
                </div>
              </div>
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-black text-emerald-300 tabular-nums">
                  <AnimatedCounter value={2019} />
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Relawan Bongsor
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <Link href="#quick-tracker">
                <Button
                  size="lg"
                  className="rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 shadow-md cursor-pointer gap-2 transition-all active:scale-95"
                >
                  <span>Cek Status Bantuan</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/aspirasi">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-xl border-white/20 bg-white/5 hover:bg-white/15 text-white font-medium px-6 cursor-pointer transition-colors"
                >
                  Lapor Aspirasi Warga
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Kolom Visual: Official Parliamentary Matting Portrait with Framer Motion Hover (5 cols) */}
          <div className="lg:col-span-5 relative flex justify-center items-end">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.015 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="relative w-full max-w-[400px] rounded-2xl border border-amber-400/25 bg-gradient-to-b from-white/10 via-white/5 to-black/40 p-3.5 shadow-2xl backdrop-blur-md ring-1 ring-white/10 group cursor-pointer select-none will-change-transform"
            >
              {/* Inner Classical Matting Frame */}
              <div className="relative rounded-xl border border-white/15 overflow-hidden bg-gradient-to-b from-emerald-950/40 via-emerald-950/20 to-black/60 pt-4 pb-2 transition-colors duration-500 group-hover:border-amber-400/40">
                
                {/* Status Crest Pin with counter-hover reaction */}
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                  className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-md border border-amber-400/40 bg-slate-950/80 px-2.5 py-1 text-[10px] font-bold text-amber-300 uppercase tracking-wider backdrop-blur-md shadow-sm transition-all duration-300 group-hover:border-amber-400/70"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>100% Terverifikasi</span>
                </motion.div>

                {/* Portrait with Framer Motion Smooth Micro-Zoom */}
                <div
                  className="relative overflow-hidden"
                  style={{
                    maskImage: "linear-gradient(to bottom, black 70%, rgba(0,0,0,0.5) 88%, transparent 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, black 70%, rgba(0,0,0,0.5) 88%, transparent 100%)",
                  }}
                >
                  <motion.div
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.045, y: -4 }}
                    transition={{ type: "spring", stiffness: 280, damping: 22 }}
                    className="will-change-transform"
                  >
                    <Image
                      src="/images/soni-hero.png"
                      alt="H. Soni Daniswara, DPRD Kota Bandung"
                      width={440}
                      height={510}
                      priority
                      className="mx-auto h-[390px] sm:h-[460px] w-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] transition-all duration-500"
                    />
                  </motion.div>
                </div>

                {/* Engraved Parliamentary Nameplate with Hover Elevation */}
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  className="absolute -bottom-1 inset-x-3 rounded-xl border border-amber-400/30 bg-slate-950/95 py-2.5 px-3.5 shadow-xl text-center backdrop-blur-lg transition-colors duration-300 group-hover:border-amber-400/60"
                >
                  <p className="text-xs font-bold text-white tracking-wide flex items-center justify-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    <span>H. Soni Daniswara, S.E.</span>
                  </p>
                  <p className="text-[10px] font-medium text-emerald-300/80 uppercase tracking-wider mt-0.5">
                    Ketua Badan Kehormatan DPRD Kota Bandung
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
