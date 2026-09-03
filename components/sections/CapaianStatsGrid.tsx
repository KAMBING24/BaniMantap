"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { GraduationCap, Home, Sparkles, CheckCircle2 } from "lucide-react";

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
      icon: CheckCircle2,
      badge: "Realisasi Penuh",
      color: "text-emerald-700",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Beasiswa PIP Sekolah",
      num: totalPIP,
      suffix: "",
      subtitle: `2025 (${pip2025.toLocaleString("id-ID")}) & 2026 (${pip2026.toLocaleString("id-ID")})`,
      icon: GraduationCap,
      badge: "SD, SMP, SMA/SMK",
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
    {
      title: "RUTILAHU",
      num: 977,
      suffix: "",
      subtitle: "Bedah Rumah & Infrastruktur",
      icon: Home,
      badge: "Usulan Reses",
      color: "text-sky-700",
      bgColor: "bg-sky-50",
    },
    {
      title: "KIP Kuliah & Ekraf",
      num: 880,
      suffix: "+",
      subtitle: "Pemberdayaan Mahasiswa & UMKM",
      icon: Sparkles,
      badge: "Ekonomi Kerakyatan",
      color: "text-emerald-800",
      bgColor: "bg-emerald-50",
    },
  ];

  return (
    <section className="py-12 -mt-10 relative z-20">
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.5, delay: 0.08 * idx, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:border-emerald-300 hover:shadow-xl hover:shadow-slate-900/5 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-2xl ${kpi.bgColor} ${kpi.color} group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                      {kpi.badge}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-slate-500">{kpi.title}</h3>
                  <div className="mt-1 text-3xl font-extrabold text-slate-900 tracking-tight tabular-nums">
                    <AnimatedCounter value={kpi.num} suffix={kpi.suffix} />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  <p className="text-xs font-medium text-slate-500">{kpi.subtitle}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
