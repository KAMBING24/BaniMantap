"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Building, Quote } from "lucide-react";

export function ProfileHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden hero-mesh-gradient text-white pt-16 sm:pt-24 lg:pt-28 pb-16 sm:pb-24 border-b border-emerald-900/60">
      {/* Subtle Architectural Grid Lines */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Clean Dignified Portrait (5 cols) */}
          <div className="lg:col-span-5 relative flex justify-center items-end order-2 lg:order-1">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[320px] sm:max-w-[380px] group"
            >
              {/* Photo with natural blend */}
              <div
                className="relative overflow-hidden"
                style={{
                  maskImage: "linear-gradient(to bottom, black 72%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 72%, transparent 100%)",
                }}
              >
                <Image
                  src="/images/soni-hero.png"
                  alt="H. Soni Daniswara, S.E. - DPRD Kota Bandung"
                  width={420}
                  height={480}
                  priority
                  className="mx-auto h-[280px] sm:h-[380px] lg:h-[440px] w-auto object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.4)] group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                />
              </div>

              {/* Clean nameplate */}
              <div className="text-center mt-2.5">
                <p className="text-sm sm:text-base font-bold text-white tracking-wide">
                  H. Soni Daniswara, S.E.
                </p>
                <p className="text-[10px] sm:text-[11px] font-medium text-emerald-300/80 uppercase tracking-wider mt-0.5">
                  Ketua BK · Komisi IV DPRD Kota Bandung
                </p>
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
            className="lg:col-span-7 space-y-5 sm:space-y-6 order-1 lg:order-2"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-amber-400/30 bg-emerald-950/80 px-3 py-1.5 text-xs font-semibold text-amber-200 shadow-xs backdrop-blur-md"
            >
              <Building className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="uppercase tracking-wide text-[10px] sm:text-[11px] font-bold">
                Fraksi Partai Kebangkitan Bangsa (PKB) · No. Urut 2
              </span>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="space-y-2 sm:space-y-3"
            >
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-[1.12]">
                H. Soni Daniswara, S.E.
              </h1>
              <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs sm:text-sm font-semibold text-emerald-200">
                <span className="px-2.5 py-1 rounded-md bg-emerald-900/90 border border-emerald-500/30">
                  Ketua Badan Kehormatan
                </span>
                <span>·</span>
                <span className="px-2.5 py-1 rounded-md bg-emerald-900/90 border border-emerald-500/30">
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
              className="relative rounded-xl border-l-2 sm:border-l-3 border-amber-400 bg-black/25 p-4 sm:p-5 backdrop-blur-md"
            >
              <Quote className="absolute top-3 right-3 w-6 h-6 text-white/10 pointer-events-none" />
              <p className="font-serif italic text-sm sm:text-base lg:text-lg text-emerald-100/90 leading-relaxed font-normal">
                &ldquo;Amanah rakyat adalah kehormatan tertinggi. Tugas wakil rakyat bukan sekadar berbicara di gedung dewan, melainkan hadir mendengar langsung, mengadvokasi hak kesehatan warga, dan memastikan tidak ada anak di Dapil 5 yang terhalang pendidikannya.&rdquo;
              </p>
            </motion.blockquote>

            {/* Quick Stat Pill */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/15 bg-black/30 p-3 sm:p-4 text-center backdrop-blur-md shadow-lg max-w-lg"
            >
              <div className="px-1.5 sm:px-2">
                <div className="text-xl sm:text-3xl font-black text-amber-400 tabular-nums">
                  <AnimatedCounter value={9362} />
                </div>
                <div className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Suara Sah Dapil 5
                </div>
              </div>
              <div className="px-1.5 sm:px-2">
                <div className="text-xl sm:text-3xl font-black text-white">3 Kec.</div>
                <div className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Wilayah Konstituen
                </div>
              </div>
              <div className="px-1.5 sm:px-2">
                <div className="text-xl sm:text-3xl font-black text-emerald-300 tabular-nums">
                  <AnimatedCounter value={2019} />
                </div>
                <div className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-300">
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
