"use client";
import { useState, useMemo } from "react";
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
};

export function CapaianExplorer({ data = {} }: { data?: Record<string, number> }) {
  const [query, setQuery] = useState("");
  const [selectedKecamatan, setSelectedKecamatan] = useState<string>("all");

  const items = useMemo(() => {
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
          ["SUKA ASIH", 310],
          ["JAMIKA", 290],
          ["ANCOL", 340],
          ["BALONGGEDE", 280],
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
        const matchKecamatan =
          selectedKecamatan === "all" ||
          item.kecamatan.toLowerCase() === selectedKecamatan.toLowerCase();
        return matchQuery && matchKecamatan;
      })
      .sort((a, b) => b.count - a.count);
  }, [data, query, selectedKecamatan]);

  const districtList = ["all", "Bojongloa Kaler", "Astana Anyar", "Regol"];

  return (
    <section className="py-16 sm:py-24 bg-white">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-5 sm:gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-800">
              Direktori Wilayah Konstituen
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-slate-900">
              Eksplorasi Sebaran per Kelurahan
            </h2>
            <div className="mt-3 h-0.5 w-12 bg-amber-600/80" />
            <p className="mt-3 text-xs sm:text-sm text-slate-600 max-w-xl font-normal">
              Cari dan pantau sebaran penerima manfaat di wilayah Dapil 5 Kota Bandung (Bojongloa Kaler, Astana Anyar, Regol).
            </p>
          </div>

          {/* Search Box: 44px min height */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama kelurahan..."
              className="w-full min-h-[44px] rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-4 text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-all"
            />
          </div>
        </div>

        {/* District Filter Pills: smooth horizontal scrolling on mobile */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-3 mb-6 sm:mb-8 text-xs font-semibold text-slate-600 scrollbar-none">
          <span className="flex items-center gap-1 text-slate-400 shrink-0 mr-1 text-xs">
            <Filter className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Kecamatan:</span>
          </span>
          {districtList.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setSelectedKecamatan(d)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg transition-all shrink-0 cursor-pointer whitespace-nowrap text-xs ${
                selectedKecamatan === d
                  ? "bg-emerald-900 text-white font-bold shadow-xs"
                  : "bg-stone-100 text-slate-600 hover:bg-stone-200 active:bg-stone-300"
              }`}
            >
              {d === "all" ? "Semua Wilayah" : d}
            </button>
          ))}
        </div>

        {/* Ward Cards Grid */}
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-stone-200 p-8 sm:p-12 text-center">
            <MapPin className="mx-auto w-8 h-8 text-slate-300 mb-2" />
            <p className="text-sm font-bold text-slate-700">Kelurahan tidak ditemukan</p>
            <p className="text-xs text-slate-400 mt-1">Coba kata kunci lain atau pilih &quot;Semua Wilayah&quot;</p>
          </div>
        ) : (
          <div className="grid gap-3.5 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <div
                key={item.kelurahan}
                className="rounded-xl border border-stone-200 bg-stone-50/40 p-4 sm:p-5 hover:border-emerald-700/40 hover:bg-white hover:shadow-xs transition-all duration-200 flex flex-col justify-between cursor-default"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                      Kec. {item.kecamatan}
                    </span>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  </div>
                  <h3 className="font-serif text-sm sm:text-base font-normal text-slate-900 mt-1">{item.kelurahan}</h3>
                </div>

                <div className="mt-3.5 sm:mt-4 pt-2.5 sm:pt-3 border-t border-stone-200/80 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-slate-500">Penerima SK:</span>
                  <span className="text-sm sm:text-base font-black text-slate-900 tabular-nums">
                    {item.count.toLocaleString("id-ID")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
