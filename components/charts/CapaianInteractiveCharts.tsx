"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { BarChart3, Users, Layers, PieChart, CheckCircle2, ArrowRight } from "lucide-react";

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
    <section id="analitik-data" className="py-16 bg-slate-50 border-y border-slate-200/80">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              Visual Analytics Dashboard
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Analitik & Sebaran Data Advokasi
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Eksplorasi data realisasi berdasarkan wilayah kecamatan, profil demografi gender, dan jenis program bantuan.
            </p>
          </div>

          {/* Interactive Tab Switcher */}
          <div className="flex items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-2xl text-xs font-bold text-slate-600 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab("kecamatan")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === "kecamatan"
                  ? "bg-white text-emerald-800 shadow-sm"
                  : "hover:text-slate-900"
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Sebaran per Kecamatan</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("gender")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === "gender"
                  ? "bg-white text-emerald-800 shadow-sm"
                  : "hover:text-slate-900"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Demografi Gender</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("program")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === "program"
                  ? "bg-white text-emerald-800 shadow-sm"
                  : "hover:text-slate-900"
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Distribusi Program</span>
            </button>
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          {activeTab === "kecamatan" && (
            <motion.div
              key="kecamatan"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Distribusi Wilayah Dapil 5</h3>
                  <p className="text-xs text-slate-500">Jumlah penerima manfaat terverifikasi di tiap kecamatan</p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
                  Total {data.total.toLocaleString("id-ID")} Penerima
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {kecamatanEntries.map(([kec, val], idx) => (
                  <div key={kec} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold text-slate-800 uppercase tracking-wide text-xs">{kec}</span>
                      <span className="font-black text-emerald-700 tabular-nums text-base">{val.toLocaleString("id-ID")}</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-200/80">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(val / maxKec) * 100}%` }}
                        transition={{ duration: 0.6, delay: 0.05 * idx }}
                        className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500"
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium text-right">
                      {Math.round((val / data.total) * 100)}% dari total suara penerima
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "gender" && (
            <motion.div
              key="gender"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-lg font-bold text-slate-900">Demografi Penerima Berdasarkan Gender</h3>
                <p className="text-xs text-slate-500">Rasio penerima program beasiswa dan advokasi sosial</p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-sky-100 bg-sky-50/50 p-6 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Laki-Laki</span>
                    <div className="mt-1 text-3xl font-black text-sky-900 tabular-nums">
                      {(data.byGender.L || 2545).toLocaleString("id-ID")}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{pctL}% dari total penerima</p>
                  </div>
                  <div className="h-16 w-16 rounded-2xl bg-sky-500 text-white flex items-center justify-center font-bold text-lg">
                    {pctL}%
                  </div>
                </div>

                <div className="rounded-2xl border border-rose-100 bg-rose-50/50 p-6 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-rose-700">Perempuan</span>
                    <div className="mt-1 text-3xl font-black text-rose-900 tabular-nums">
                      {(data.byGender.P || 2580).toLocaleString("id-ID")}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{pctP}% dari total penerima</p>
                  </div>
                  <div className="h-16 w-16 rounded-2xl bg-rose-500 text-white flex items-center justify-center font-bold text-lg">
                    {pctP}%
                  </div>
                </div>
              </div>

              {/* Combined Progress Ratio Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span className="text-sky-700">Laki-Laki ({pctL}%)</span>
                  <span className="text-rose-700">Perempuan ({pctP}%)</span>
                </div>
                <div className="h-3.5 overflow-hidden rounded-full bg-slate-100 flex">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pctL}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full bg-sky-500"
                  />
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pctP}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full bg-rose-500"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "program" && (
            <motion.div
              key="program"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-lg font-bold text-slate-900">Distribusi Berdasarkan Jenis Program</h3>
                <p className="text-xs text-slate-500">Pemberdayaan pendidikan, perumahan layak, dan ekonomi kerakyatan</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {programEntries.map(([prog, val]) => (
                  <div key={prog} className="p-5 rounded-2xl border border-slate-100 bg-slate-50 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                        {prog}
                      </span>
                      <span className="text-base font-black text-slate-900 tabular-nums">
                        {val.toLocaleString("id-ID")}
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-amber-500"
                        style={{ width: `${Math.min((val / maxProg) * 100, 100)}%` }}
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
