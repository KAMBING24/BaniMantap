"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ShieldCheck, Award, MapPin, CheckCircle, Sparkles } from "lucide-react";

export function ProfileHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden hero-mesh-gradient text-white pt-12 pb-20 lg:pt-16 lg:pb-28">
      {/* Decorative ambient lighting */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-10 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Portrait Framing Arch with Interactive Hover (5 cols) */}
          <div className="lg:col-span-5 relative flex justify-center items-end">
            <div className="absolute inset-0 m-auto h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-emerald-600/25 blur-3xl pointer-events-none" />

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.015 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="relative z-10 w-full max-w-[380px] cursor-pointer group select-none will-change-transform"
            >
              {/* Arch Backdrop Frame with Interactive Glow */}
              <div className="absolute inset-x-3 top-6 bottom-0 rounded-t-[3.5rem] rounded-b-3xl border border-emerald-400/25 bg-gradient-to-b from-emerald-500/10 via-emerald-950/40 to-transparent backdrop-blur-sm -z-10 shadow-2xl transition-all duration-500 group-hover:border-amber-400/50 group-hover:shadow-[0_20px_50px_rgba(4,120,87,0.35)] group-hover:bg-gradient-to-b group-hover:from-emerald-500/20 group-hover:via-emerald-950/60 group-hover:to-transparent">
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

              {/* Photo with gradient mask fade & micro zoom */}
              <div
                className="relative overflow-hidden pt-3 pb-2"
                style={{
                  maskImage: "linear-gradient(to bottom, black 65%, rgba(0,0,0,0.4) 85%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 65%, rgba(0,0,0,0.4) 85%, transparent 100%)",
                }}
              >
                <Image
                  src="/images/soni-hero.png"
                  alt="H. Soni Daniswara, S.E. - DPRD Kota Bandung"
                  width={420}
                  height={480}
                  priority
                  className="mx-auto h-[380px] sm:h-[440px] w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform duration-500 ease-out will-change-transform"
                />
              </div>

              {/* Glowing Base Pedestal Bar */}
              <div className="absolute -bottom-1 inset-x-8 h-1.5 bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent blur-sm -z-5 group-hover:via-amber-400/70 transition-colors duration-500" />

              {/* Verified Badge */}
              <div className="absolute -bottom-2 inset-x-6 sm:inset-x-8 rounded-2xl border border-white/20 bg-slate-900/90 py-2.5 px-4 shadow-2xl backdrop-blur-xl text-center ring-1 ring-white/10 group-hover:-translate-y-1 group-hover:border-emerald-400/40 transition-all duration-300">
                <p className="text-xs font-bold text-white flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>DPRD Kota Bandung 2024–2029</span>
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Profil & Visi Kepemimpinan with Staggered Entrance */}
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.12, delayChildren: 0.1 },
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
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Fraksi Partai Kebangkitan Bangsa (PKB) · No. Urut 2</span>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="space-y-2"
            >
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white leading-tight">
                H. Soni Daniswara, S.E.
              </h1>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-sm font-semibold text-emerald-200">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-900/80 border border-emerald-500/30">
                  Ketua Badan Kehormatan
                </span>
                <span>·</span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-900/80 border border-emerald-500/30">
                  Komisi IV DPRD Kota Bandung
                </span>
              </div>
            </motion.div>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl"
            >
              &quot;Amanah rakyat adalah kehormatan tertinggi. Tugas wakil rakyat bukan sekadar berbicara di gedung dewan, tetapi hadir mendengar, mengadvokasi kesehatan, dan memastikan hak pendidikan warga terpenuhi tanpa syarat berbelit.&quot;
            </motion.p>

            {/* Quick Stat Pill with AnimatedCounter */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="grid grid-cols-3 gap-3 max-w-md pt-2"
            >
              <div className="rounded-2xl border border-white/15 bg-white/5 p-3.5 text-center backdrop-blur-md">
                <div className="text-xl sm:text-2xl font-black text-amber-400">
                  <AnimatedCounter value={9362} />
                </div>
                <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Suara Sah Dapil 5
                </div>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-3.5 text-center backdrop-blur-md">
                <div className="text-xl sm:text-2xl font-black text-white">4 Kec.</div>
                <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Wilayah Konstituen
                </div>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-3.5 text-center backdrop-blur-md">
                <div className="text-xl sm:text-2xl font-black text-emerald-400">
                  <AnimatedCounter value={2019} />
                </div>
                <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-300">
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
