"use client";
import { motion, useReducedMotion } from "framer-motion";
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
          {/* Left Column: Portrait Framing Arch (5 cols) */}
          <div className="lg:col-span-5 relative flex justify-center items-end">
            <div className="absolute inset-0 m-auto h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-emerald-600/25 blur-3xl" />

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-[380px]"
            >
              {/* Arch Backdrop Frame */}
              <div className="absolute inset-x-3 top-6 bottom-0 rounded-t-[3.5rem] rounded-b-3xl border border-emerald-400/25 bg-gradient-to-b from-emerald-500/10 via-emerald-950/40 to-transparent backdrop-blur-sm -z-10 shadow-2xl">
                <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />
              </div>

              {/* Photo with gradient mask fade */}
              <div
                className="relative overflow-hidden pt-3 pb-2"
                style={{
                  maskImage: "linear-gradient(to bottom, black 65%, rgba(0,0,0,0.4) 85%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 65%, rgba(0,0,0,0.4) 85%, transparent 100%)",
                }}
              >
                <img
                  src="/images/soni-hero.png"
                  alt="H. Soni Daniswara, S.E. - DPRD Kota Bandung"
                  className="mx-auto h-[380px] sm:h-[440px] w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)]"
                />
              </div>

              {/* Verified Badge */}
              <div className="absolute -bottom-2 inset-x-8 rounded-xl border border-white/20 bg-slate-900/90 py-2.5 px-4 shadow-xl backdrop-blur-xl text-center">
                <p className="text-xs font-bold text-white flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>DPRD Kota Bandung 2024–2029</span>
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Profil & Visi Kepemimpinan (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/60 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 shadow-sm backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Fraksi Partai Kebangkitan Bangsa (PKB) · No. Urut 2</span>
            </div>

            <div className="space-y-2">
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
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              &quot;Amanah rakyat adalah kehormatan tertinggi. Tugas wakil rakyat bukan sekadar berbicara di gedung dewan, tetapi hadir mendengar, mengadvokasi kesehatan, dan memastikan hak pendidikan warga terpenuhi tanpa syarat berbelit.&quot;
            </p>

            {/* Quick Stat Pill */}
            <div className="grid grid-cols-3 gap-3 max-w-md pt-2">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-3.5 text-center backdrop-blur-md">
                <div className="text-xl sm:text-2xl font-black text-amber-400">9.362</div>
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
                <div className="text-xl sm:text-2xl font-black text-emerald-400">2019</div>
                <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Awal Bongsor
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
