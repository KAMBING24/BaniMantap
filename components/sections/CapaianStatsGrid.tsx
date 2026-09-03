import { Container } from "@/components/layout/Container";
import { GraduationCap, Home, Sparkles, CheckCircle2, TrendingUp, Users } from "lucide-react";

interface CapaianStatsGridProps {
  total?: number;
  stats?: {
    pip2025?: number;
    pip2026?: number;
    total?: number;
  };
}

export function CapaianStatsGrid({ total = 5141, stats }: CapaianStatsGridProps) {
  const pip2025 = stats?.pip2025 ?? 2391;
  const pip2026 = stats?.pip2026 ?? 1312;
  const totalPIP = pip2025 + pip2026;

  const kpis = [
    {
      title: "Total Realisasi SK",
      count: total.toLocaleString("id-ID"),
      subtitle: "By Name By Address Terverifikasi",
      icon: CheckCircle2,
      badge: "Realisasi Penuh",
      color: "text-emerald-700",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
    },
    {
      title: "Beasiswa PIP Sekolah",
      count: totalPIP.toLocaleString("id-ID"),
      subtitle: `2025 (${pip2025.toLocaleString("id-ID")}) & 2026 (${pip2026.toLocaleString("id-ID")})`,
      icon: GraduationCap,
      badge: "SD, SMP, SMA/SMK",
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
    },
    {
      title: "RUTILAHU & Pokir",
      count: "977",
      subtitle: "Bedah Rumah & Infrastruktur",
      icon: Home,
      badge: "Usulan Reses",
      color: "text-sky-700",
      bgColor: "bg-sky-50",
      borderColor: "border-sky-200",
    },
    {
      title: "KIP Kuliah & Ekraf",
      count: "880+",
      subtitle: "Pemberdayaan Mahasiswa & UMKM",
      icon: Sparkles,
      badge: "Ekonomi Kerakyatan",
      color: "text-emerald-800",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
    },
  ];

  return (
    <section className="py-12 -mt-10 relative z-20">
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-2xl ${kpi.bgColor} ${kpi.color} group-hover:scale-105 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                      {kpi.badge}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-slate-500">{kpi.title}</h3>
                  <div className="mt-1 text-3xl font-extrabold text-slate-900 tracking-tight tabular-nums">
                    {kpi.count}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  <p className="text-xs font-medium text-slate-500">{kpi.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
