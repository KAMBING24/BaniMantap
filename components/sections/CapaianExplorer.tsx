"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Search, MapPin, CheckCircle, Filter } from "lucide-react";

const KECAMATAN_MAP: Record<string, string> = {
  // Regol
  "CISEUREUH": "Regol",
  "ANCOL": "Regol",
  "PASIRLUYU": "Regol",
  "BALONGGEDE": "Regol",
  "CIATEUL": "Regol",
  "PUNGKUR": "Regol",
  // Astana Anyar
  "CIBADAK": "Astana Anyar",
  "KARANGANYAR": "Astana Anyar",
  "NYENGSERET": "Astana Anyar",
  "PANJUNAN": "Astana Anyar",
  "PELINDUNG HEWAN": "Astana Anyar",
  // Bojongloa Kaler
  "BABAKAN ASIH": "Bojongloa Kaler",
  "BABAKAN TAROGONG": "Bojongloa Kaler",
  "JAMIKA": "Bojongloa Kaler",
  "KOPO": "Bojongloa Kaler",
  "SUKA ASIH": "Bojongloa Kaler",
  // Bojongloa Kidul
  "CIBADUYUT": "Bojongloa Kidul",
  "CIBADUYUT KIDUL": "Bojongloa Kidul",
  "CIBADUYUT WETAN": "Bojongloa Kidul",
  "KEBON LEGA": "Bojongloa Kidul",
  "MEKARWANGI": "Bojongloa Kidul",
  "SITUSAEUR": "Bojongloa Kidul",
};

export function CapaianExplorer({ data = {} }: { data?: Record<string, number> }) {
  const [query, setQuery] = useState("");
  const [selectedKecamatan, setSelectedKecamatan] = useState<string>("all");

  const items = useMemo(() => {
    // If empty fallback data provided
    const entries: [string, number][] = Object.entries(data).length > 0
      ? (Object.entries(data) as [string, number][])
      : [
          ["BABAKAN ASIH", 1200],
          ["BABAKAN TAROGONG", 900],
          ["KOPO", 800],
          ["PANJUNAN", 450],
          ["CIBADAK", 380],
          ["NYENGSERET", 320],
          ["CISEUREUH", 580],
          ["PASIRLUYU", 480],
          ["CIBADUYUT", 510],
          ["MEKARWANGI", 360],
          ["SUKA ASIH", 310],
          ["JAMIKA", 290],
        ];

    return entries
      .map(([kel, count]) => {
        const cleanName = String(kel).toUpperCase();
        const kec = KECAMATAN_MAP[cleanName] || "Dapil 5";
        return { kelurahan: String(kel), count: Number(count), kecamatan: kec };
      })
      .filter((item) => {
        const matchQuery =
          item.kelurahan.toLowerCase().includes(query.toLowerCase()) ||
          item.kecamatan.toLowerCase().includes(query.toLowerCase());
        const matchKec =
          selectedKecamatan === "all" ||
          item.kecamatan.toLowerCase() === selectedKecamatan.toLowerCase();
        return matchQuery && matchKec;
      })
      .sort((a, b) => b.count - a.count);
  }, [data, query, selectedKecamatan]);

  const districtList = ["all", "Bojongloa Kaler", "Astana Anyar", "Regol", "Bojongloa Kidul"];

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              Smart Ward Explorer
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Eksplorasi Sebaran per Kelurahan
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Cari dan pantau sebaran penerima manfaat di 23 kelurahan wilayah Dapil 5 Kota Bandung.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama kelurahan..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>
        </div>

        {/* District Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 text-xs font-semibold text-slate-600">
          <span className="flex items-center gap-1 text-slate-400 shrink-0">
            <Filter className="w-3.5 h-3.5" />
            <span>Kecamatan:</span>
          </span>
          {districtList.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setSelectedKecamatan(d)}
              className={`px-3 py-1.5 rounded-xl transition-all shrink-0 cursor-pointer ${
                selectedKecamatan === d
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {d === "all" ? "Semua Wilayah" : d}
            </button>
          ))}
        </div>

        {/* Ward Cards Grid */}
        {items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 p-12 text-center">
            <MapPin className="mx-auto w-8 h-8 text-slate-300 mb-2" />
            <p className="text-sm font-bold text-slate-700">Kelurahan tidak ditemukan</p>
            <p className="text-xs text-slate-400 mt-1">Coba kata kunci lain atau pilih &quot;Semua Wilayah&quot;</p>
          </div>
        ) : (
          <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ y: -4 }}
                  key={item.kelurahan}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 hover:border-emerald-300 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between cursor-default"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-md">
                        Kec. {item.kecamatan}
                      </span>
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mt-1">{item.kelurahan}</h3>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-500">Penerima SK:</span>
                    <span className="text-base font-black text-emerald-700 tabular-nums">
                      {item.count.toLocaleString("id-ID")}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </Container>
    </section>
  );
}
