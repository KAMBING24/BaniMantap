"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { GraduationCap, Home, ShieldCheck, FileSpreadsheet } from "lucide-react";

interface CapaianStatsGridProps {
  total?: number;
  stats?: {
    pip2025?: number;
    pip2026?: number;
    total?: number;
  };
}

export function CapaianStatsGrid({ total = 5141, stats }: CapaianStatsGridProps) {
  const shouldReduceMotion = useReducedMotion();
  const pip2025 = stats?.pip2025 ?? 2391;
  const pip2026 = stats?.pip2026 ?? 1312;
  const totalPIP = pip2025 + pip2026;

  const kpis = [
    {
      title: "Total Realisasi SK",
      num: total,
      suffix: "",
      subtitle: "By Name By Address Terverifikasi",
      icon: ShieldCheck,
      badge: "SK Resmi Kementerian",
      color: "text-emerald-800",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Beasiswa PIP Sekolah",
      num: totalPIP,
      suffix: "",
      subtitle: `2025 (${pip2025.toLocaleString("id-ID")}) & 2026 (${pip2026.toLocaleString("id-ID")})`,
      icon: GraduationCap,
      badge: "SD, SMP, SMA/SMK",
      color: "text-amber-800",
      bgColor: "bg-amber-50",
    },
    {
      title: "RUTILAHU",
      num: 977,
      suffix: "",
      subtitle: "Bedah Rumah Tidak Layak Huni",
      icon: Home,
      badge: "Usulan Reses Dapil 5",
      color: "text-slate-800",
      bgColor: "bg-stone-100",
    },
    {
      title: "KIP Kuliah & Ekraf",
      num: 880,
      suffix: "+",
      subtitle: "Pemberdayaan Mahasiswa & UMKM",
      icon: FileSpreadsheet,
      badge: "Ekonomi Kerakyatan",
      color: "text-emerald-800",
      bgColor: "bg-emerald-50",
    },
  ];

  return (
    <section className="py-8 sm:py-10 -mt-8 sm:-mt-10 relative z-20">
      <Container>
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: 0.05 * idx }}
                className="rounded-2xl border border-stone-200/90 bg-white p-4 sm:p-6 shadow-xs hover:border-emerald-700/40 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-stone-100 px-2 py-0.5 rounded-md border border-stone-200/60">
                      {kpi.badge}
                    </span>
                    <div className={`p-2 rounded-xl ${kpi.bgColor} ${kpi.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {kpi.title}
                  </h3>
                  <div className="mt-1 font-serif text-2xl sm:text-3xl font-normal text-slate-900 tracking-tight tabular-nums">
                    <AnimatedCounter value={kpi.num} suffix={kpi.suffix} />
                  </div>
                </div>

                <div className="mt-4 sm:mt-5 pt-3 border-t border-stone-100">
                  <p className="text-[11px] sm:text-xs text-slate-500 font-medium">{kpi.subtitle}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
