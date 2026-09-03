"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ShieldCheck, Award, Building, Quote } from "lucide-react";

export function ProfileHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden hero-mesh-gradient text-white pt-24 pb-20 sm:pt-28 sm:pb-24 border-b border-emerald-900/60">
      {/* Subtle Architectural Grid Lines */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Official Portrait Framing with Framer Motion Hover (5 cols) */}
          <div className="lg:col-span-5 relative flex justify-center items-end">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.015 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="relative w-full max-w-[390px] rounded-2xl border border-amber-400/30 bg-gradient-to-b from-white/10 via-white/5 to-black/40 p-3.5 shadow-2xl backdrop-blur-md ring-1 ring-white/10 group cursor-pointer select-none will-change-transform"
            >
              <div className="relative rounded-xl border border-white/15 overflow-hidden bg-gradient-to-b from-emerald-950/40 via-emerald-950/20 to-black/60 pt-4 pb-2 transition-colors duration-500 group-hover:border-amber-400/40">
                
                {/* Official Verification Tag with hover reaction */}
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                  className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-md border border-amber-400/40 bg-slate-950/85 px-2.5 py-1 text-[10px] font-bold text-amber-300 uppercase tracking-wider backdrop-blur-md transition-all duration-300 group-hover:border-amber-400/70"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>DPRD Kota Bandung 2024–2029</span>
                </motion.div>

                {/* Photo with Framer Motion Smooth Micro-Zoom */}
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
                      alt="H. Soni Daniswara, S.E. - DPRD Kota Bandung"
                      width={420}
                      height={480}
                      priority
                      className="mx-auto h-[380px] sm:h-[440px] w-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] transition-all duration-500"
                    />
                  </motion.div>
                </div>

                {/* Engraved Plaque with Hover Elevation */}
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

          {/* Right Column: Profil & Visi Kepemimpinan (7 cols) */}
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
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-amber-400/30 bg-emerald-950/80 px-3.5 py-1.5 text-xs font-semibold text-amber-200/90 shadow-sm backdrop-blur-md"
            >
              <Building className="w-3.5 h-3.5 text-amber-400" />
              <span className="uppercase tracking-wide text-[11px] font-bold">
                Fraksi Partai Kebangkitan Bangsa (PKB) · No. Urut 2
              </span>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
              className="space-y-3"
            >
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-[1.12]">
                H. Soni Daniswara, S.E.
              </h1>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs sm:text-sm font-semibold text-emerald-200">
                <span className="px-3 py-1 rounded-lg bg-emerald-900/90 border border-emerald-500/30">
                  Ketua Badan Kehormatan
                </span>
                <span>·</span>
                <span className="px-3 py-1 rounded-lg bg-emerald-900/90 border border-emerald-500/30">
                  Komisi IV DPRD Kota Bandung
                </span>
              </div>
            </motion.div>

            {/* Editorial Pull-Quote */}
            <motion.blockquote
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="relative rounded-2xl border-l-3 border-amber-400 bg-black/25 p-5 backdrop-blur-md"
            >
              <Quote className="absolute top-3 right-3 w-8 h-8 text-white/5 pointer-events-none" />
              <p className="font-serif italic text-base sm:text-lg text-emerald-100/90 leading-relaxed font-normal">
                &ldquo;Amanah rakyat adalah kehormatan tertinggi. Tugas wakil rakyat bukan sekadar berbicara di gedung dewan, melainkan hadir mendengar langsung, mengadvokasi hak kesehatan warga, dan memastikan tidak ada anak di Dapil 5 yang terhalang pendidikannya.&rdquo;
              </p>
            </motion.blockquote>

            {/* Quick Stat Pill */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
              className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/15 bg-black/25 p-4 text-center backdrop-blur-md shadow-lg max-w-lg"
            >
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-black text-amber-400 tabular-nums">
                  <AnimatedCounter value={9362} />
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Suara Sah Dapil 5
                </div>
              </div>
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-black text-white">3 Kec.</div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Wilayah Konstituen
                </div>
              </div>
              <div className="px-2">
                <div className="text-2xl sm:text-3xl font-black text-emerald-300 tabular-nums">
                  <AnimatedCounter value={2019} />
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Awal Bongsor
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
