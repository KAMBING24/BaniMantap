"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Search, FileSearch, CheckCircle2 } from "lucide-react";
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
        initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7 shadow-xl shadow-slate-900/5 ring-1 ring-slate-900/5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-100 shrink-0">
              <FileSearch className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Pusat Pengecekan Bantuan Warga
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 font-normal">
                Verifikasi nama Anda dalam SK Resmi Program Advokasi Dewan Dapil 5
              </p>
            </div>
          </div>

          {/* Category Tabs: Mobile Horizontal Scrollable */}
          <div className="flex items-center gap-1.5 p-1 bg-stone-100/90 rounded-xl text-xs font-semibold text-slate-600 overflow-x-auto scrollbar-none">
            {[
              { id: "pip" as const, label: "PIP Sekolah" },
              { id: "kip" as const, label: "KIP Kuliah" },
              { id: "rutilahu" as const, label: "RUTILAHU" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap text-xs ${
                  category === tab.id
                    ? "bg-white text-emerald-900 font-bold shadow-xs border border-stone-200/80"
                    : "hover:text-slate-900 text-slate-600 active:bg-stone-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Form: Full width on mobile with 48px height */}
        <form onSubmit={handleSearch} className="mt-4 sm:mt-5 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari Nama Siswa atau NIK..."
              className="w-full min-h-[48px] rounded-xl border border-stone-200 bg-stone-50/60 py-3 pl-10 pr-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-all"
            />
          </div>

          <Button
            type="submit"
            className="min-h-[48px] rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold px-7 py-3 shadow-xs cursor-pointer transition-transform active:scale-98 shrink-0 text-sm"
          >
            <span>Cek Status</span>
          </Button>
        </form>

        <div className="mt-3.5 flex items-center gap-2 text-[11px] text-slate-500 font-normal">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
          <span>Data terhubung langsung dengan salinan SK resmi Kementerian & Tim BANI MANTAP</span>
        </div>
      </motion.div>
    </section>
  );
}
