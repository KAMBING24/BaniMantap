"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ArrowRight, Building, ShieldCheck, CheckCircle2 } from "lucide-react";

export function Hero({ total = 5141 }: { total?: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden hero-mesh-gradient pt-16 sm:pt-24 lg:pt-28 pb-20 sm:pb-24 text-white border-b border-emerald-900/60">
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
            className="lg:col-span-7 space-y-5 sm:space-y-6"
          >
            {/* Institutional Seal Badge */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-amber-400/30 bg-emerald-950/80 px-3 py-1.5 text-xs font-semibold text-amber-200 shadow-xs backdrop-blur-md"
            >
              <Building className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="tracking-wide uppercase text-[10px] sm:text-[11px] font-bold">
                Fraksi PKB · DPRD Kota Bandung (Dapil 5)
              </span>
            </motion.div>

            {/* Editorial Serif Statement */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="space-y-2.5 sm:space-y-3"
            >
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-[1.15]">
                Mengabdi dengan Integritas, Hadir Membawa Bukti Nyata.
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-base font-medium text-emerald-200">
                <span className="font-bold text-white tracking-wide">H. Soni Daniswara, S.E.</span>
                <span className="text-amber-400">·</span>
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
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/15 bg-black/30 p-3.5 sm:p-4 text-center backdrop-blur-md shadow-lg max-w-lg"
            >
              <div className="px-1.5 sm:px-2">
                <div className="text-xl sm:text-3xl font-black text-amber-400 tabular-nums">
                  <AnimatedCounter value={total} suffix="+" />
                </div>
                <div className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Penerima SK
                </div>
              </div>
              <div className="px-1.5 sm:px-2">
                <div className="text-xl sm:text-3xl font-black text-white tabular-nums">
                  <AnimatedCounter value={9362} />
                </div>
                <div className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Suara Sah
                </div>
              </div>
              <div className="px-1.5 sm:px-2">
                <div className="text-xl sm:text-3xl font-black text-emerald-300 tabular-nums">
                  <AnimatedCounter value={2019} />
                </div>
                <div className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Relawan Bongsor
                </div>
              </div>
            </motion.div>

            {/* Action Buttons: Full-width on mobile for easy thumb reach */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="flex flex-col sm:flex-row gap-3 pt-2"
            >
              <Link href="#quick-tracker" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto min-h-[48px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 shadow-md cursor-pointer gap-2 transition-all active:scale-95 text-sm"
                >
                  <span>Cek Status Bantuan</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/aspirasi" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto min-h-[48px] rounded-xl border-white/20 bg-white/5 hover:bg-white/15 text-white font-semibold px-6 cursor-pointer transition-colors text-sm"
                >
                  Lapor Aspirasi Warga
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Kolom Visual: Clean Dignified Portrait (5 cols) */}
          <div className="lg:col-span-5 relative flex justify-center items-end mt-4 lg:mt-0">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[340px] sm:max-w-[380px] group"
            >
              {/* Photo with clean gradient bottom blend */}
              <div
                className="relative overflow-hidden"
                style={{
                  maskImage: "linear-gradient(to bottom, black 72%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 72%, transparent 100%)",
                }}
              >
                <Image
                  src="/images/soni-hero.png"
                  alt="H. Soni Daniswara, DPRD Kota Bandung"
                  width={440}
                  height={510}
                  priority
                  className="mx-auto h-[300px] sm:h-[400px] lg:h-[460px] w-auto object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.4)] group-hover:scale-[1.02] transition-transform duration-500 ease-out"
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

        </div>
      </div>
    </section>
  );
}
