"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { BarChart3, Users, Layers, ShieldCheck, CheckCircle2 } from "lucide-react";

interface CapaianInteractiveChartsProps {
  data: {
    total: number;
    byKecamatan: Record<string, number>;
    byGender: { L: number; P: number };
    byProgram: Record<string, number>;
  };
}

export function CapaianInteractiveCharts({ data }: CapaianInteractiveChartsProps) {
  const [activeTab, setActiveTab] = useState<"kecamatan" | "gender" | "program">("kecamatan");

  const kecamatanEntries = Object.entries(data.byKecamatan || {});
  const maxKec = Math.max(...kecamatanEntries.map(([, v]) => v), 1);

  const totalGender = (data.byGender.L || 0) + (data.byGender.P || 0) || 1;
  const pctL = Math.round(((data.byGender.L || 0) / totalGender) * 100);
  const pctP = Math.round(((data.byGender.P || 0) / totalGender) * 100);

  const programEntries = Object.entries(data.byProgram || {});
  const maxProg = Math.max(...programEntries.map(([, v]) => v), 1);

  return (
    <section id="analitik-data" className="py-20 bg-[#FAF9F6] border-y border-stone-200">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-800">
              Visual Analytics Ledger
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-slate-900">
              Analitik & Sebaran Data Advokasi
            </h2>
            <div className="mt-3 h-0.5 w-12 bg-amber-600/80" />
            <p className="mt-3 text-sm text-slate-600 max-w-xl font-normal">
              Eksplorasi data realisasi berdasarkan 3 wilayah kecamatan konstituen, profil demografi penerima, dan klasifikasi program bantuan.
            </p>
          </div>

          {/* Interactive Tab Switcher */}
          <div className="flex items-center gap-1 p-1 bg-stone-200/70 rounded-xl text-xs font-semibold text-slate-600 self-start md:self-auto relative">
            {[
              { id: "kecamatan" as const, label: "Sebaran per Kecamatan", icon: BarChart3 },
              { id: "gender" as const, label: "Demografi Gender", icon: Users },
              { id: "program" as const, label: "Distribusi Program", icon: Layers },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-lg transition-colors cursor-pointer z-10 ${
                    isActive ? "text-emerald-950 font-bold" : "hover:text-slate-900 text-slate-600"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-chart-tab"
                      className="absolute inset-0 bg-white rounded-lg shadow-xs border border-stone-200/80 -z-10"
                      transition={{ type: "spring", stiffness: 450, damping: 30 }}
                    />
                  )}
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs">
          {activeTab === "kecamatan" && (
            <motion.div
              key="kecamatan"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                <div>
                  <h3 className="font-serif text-xl font-normal text-slate-900">Distribusi 3 Kecamatan Dapil 5</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Jumlah penerima manfaat terverifikasi di tiap wilayah konstituen</p>
                </div>
                <span className="text-xs font-bold px-3 py-1 bg-emerald-50 text-emerald-800 rounded-md border border-emerald-100">
                  Total {data.total.toLocaleString("id-ID")} Penerima SK
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {kecamatanEntries.map(([kec, val]) => (
                  <div key={kec} className="p-5 rounded-xl bg-stone-50/60 border border-stone-200/70 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800 uppercase tracking-wide text-xs">{kec}</span>
                      <span className="font-black text-slate-900 tabular-nums text-base">{val.toLocaleString("id-ID")}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-stone-200">
                      <div
                        style={{ width: `${(val / maxKec) * 100}%` }}
                        className="h-full rounded-full bg-emerald-800"
                      />
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium">
                      {Math.round((val / data.total) * 100)}% dari total suara penerima manfaat
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "gender" && (
            <motion.div
              key="gender"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="border-b border-stone-100 pb-4">
                <h3 className="font-serif text-xl font-normal text-slate-900">Demografi Penerima Berdasarkan Gender</h3>
                <p className="text-xs text-slate-500 mt-0.5">Rasio penerima program beasiswa pendidikan dan advokasi sosial</p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-stone-200 bg-stone-50/50 p-6 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Siswa / Warga Laki-Laki</span>
                    <div className="mt-1 font-serif text-3xl font-normal text-slate-900 tabular-nums">
                      {(data.byGender.L || 2545).toLocaleString("id-ID")}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{pctL}% dari total penerima</p>
                  </div>
                  <div className="text-3xl font-black text-slate-300">
                    {pctL}%
                  </div>
                </div>

                <div className="rounded-xl border border-stone-200 bg-stone-50/50 p-6 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Siswa / Warga Perempuan</span>
                    <div className="mt-1 font-serif text-3xl font-normal text-slate-900 tabular-nums">
                      {(data.byGender.P || 2580).toLocaleString("id-ID")}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{pctP}% dari total penerima</p>
                  </div>
                  <div className="text-3xl font-black text-slate-300">
                    {pctP}%
                  </div>
                </div>
              </div>

              {/* Ratio Bar */}
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-700">Laki-Laki: {pctL}%</span>
                  <span className="text-emerald-900">Perempuan: {pctP}%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-stone-200 overflow-hidden flex">
                  <div style={{ width: `${pctL}%` }} className="bg-slate-700 h-full" />
                  <div style={{ width: `${pctP}%` }} className="bg-emerald-800 h-full" />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "program" && (
            <motion.div
              key="program"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="border-b border-stone-100 pb-4">
                <h3 className="font-serif text-xl font-normal text-slate-900">Distribusi Program Kerja Advokasi</h3>
                <p className="text-xs text-slate-500 mt-0.5">Klasifikasi program pendidikan, infrastruktur, dan pemberdayaan ekonomi</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {programEntries.map(([prog, count]) => (
                  <div key={prog} className="p-5 rounded-xl bg-stone-50/60 border border-stone-200/70 space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                      Program Advokasi
                    </span>
                    <h4 className="font-serif text-lg font-normal text-slate-900 mt-1">{prog}</h4>
                    <div className="text-2xl font-black text-slate-900 tabular-nums">
                      {count.toLocaleString("id-ID")}
                    </div>
                    <div className="h-2 rounded-full bg-stone-200 overflow-hidden mt-2">
                      <div
                        style={{ width: `${(count / maxProg) * 100}%` }}
                        className="h-full rounded-full bg-emerald-800"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  );
}
