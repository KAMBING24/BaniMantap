"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function QuickTracker() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"pip" | "kip" | "rutilahu">("pip");
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/capaian/cek-pip?q=${encodeURIComponent(query.trim())}&kategori=${category}`);
  };

  return (
    <section id="quick-tracker" className="relative z-20 -mt-10 sm:-mt-12 mx-auto max-w-5xl px-4 sm:px-6">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 25, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl border border-emerald-100 bg-white p-5 sm:p-7 shadow-xl shadow-slate-900/5 ring-1 ring-slate-900/5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Pusat Pengecekan Bantuan Warga
              </h2>
              <p className="text-xs text-slate-500">
                Periksa nama Anda/keluarga dalam SK Penerima Program Advokasi Dewan
              </p>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl text-xs font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => setCategory("pip")}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                category === "pip" ? "bg-white text-emerald-800 shadow-sm" : "hover:text-slate-900"
              }`}
            >
              PIP Sekolah
            </button>
            <button
              type="button"
              onClick={() => setCategory("kip")}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                category === "kip" ? "bg-white text-emerald-800 shadow-sm" : "hover:text-slate-900"
              }`}
            >
              KIP Kuliah
            </button>
            <button
              type="button"
              onClick={() => setCategory("rutilahu")}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                category === "rutilahu" ? "bg-white text-emerald-800 shadow-sm" : "hover:text-slate-900"
              }`}
            >
              Rutilahu
            </button>
          </div>
        </div>

        {/* Search Input Form */}
        <form onSubmit={handleSearch} className="mt-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari Nama Siswa atau NIK / Sekolah..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 py-3.5 pl-12 pr-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>
          <Button
            type="submit"
            size="lg"
            className="rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-8 shadow-sm cursor-pointer"
          >
            Cek Status
          </Button>
        </form>
      </motion.div>
    </section>
  );
}
