import { Container } from "@/components/layout/Container";
import { GraduationCap, Home, Briefcase, HeartPulse } from "lucide-react";

const programs = [
  {
    icon: GraduationCap,
    title: "Beasiswa PIP Sekolah",
    desc: "Program Indonesia Pintar untuk siswa SD, SMP, SMA/SMK di 3 kecamatan Dapil 5. Realisasi 2025 (2.391 siswa) dan 2026 (1.312 siswa) berdasarkan SK Kementerian.",
    stat: "3.703",
    unit: "Penerima",
    tag: "Pendidikan Dasar & Menengah",
  },
  {
    icon: GraduationCap,
    title: "KIP Kuliah & Perguruan Tinggi",
    desc: "Pendampingan mahasiswa UNAS PASIM, UNPAS, dan kampus lain di Kota Bandung. Advokasi kuota beasiswa agar tidak ada anak Dapil 5 putus kuliah.",
    stat: "22",
    unit: "Penerima",
    tag: "Pendidikan Tinggi",
  },
  {
    icon: Home,
    title: "RUTILAHU (Bedah Rumah)",
    desc: "Bantuan rumah tidak layak huni melalui data reses dan Pokok Pikiran (Pokir). Usulan diarahkan ke dinas terkait untuk perbaikan struktur dan sanitasi.",
    stat: "977",
    unit: "Usulan Rumah",
    tag: "Infrastruktur Hunian",
  },
  {
    icon: Briefcase,
    title: "Pelatihan & Ekonomi Kreatif",
    desc: "Padat karya, pelatihan kuliner hias kue Grand Pasundan, pastry level 2, dan pemberdayaan UMKM lokal di wilayah konstituen.",
    stat: "400+",
    unit: "Peserta",
    tag: "Ekonomi Kerakyatan",
  },
  {
    icon: HeartPulse,
    title: "Kesehatan & Relawan Bongsor",
    desc: "Pendampingan BPJS, Mobile JKN lansia, monitoring puskesmas Babakan Tarogong, dan ambulans gratis 24 jam untuk warga kurang mampu.",
    stat: "Ribuan",
    unit: "Terdampingi",
    tag: "Advokasi Kesehatan",
  },
];

export default function ProgramPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="hero-mesh-gradient text-white pt-16 sm:pt-24 lg:pt-28 pb-16 sm:pb-20 border-b border-emerald-900/60 relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <Container className="relative z-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
              Program Kerja Advokasi Dewan
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-[1.15]">
              Yang Dikerjakan di Dapil 5
            </h1>
            <p className="text-xs sm:text-base text-slate-300 leading-relaxed font-normal max-w-xl">
              Bantuan pendidikan, bedah rumah, pelatihan wirausaha, dan kesehatan — dengan data terverifikasi SK resmi, bukan slogan.
            </p>
          </div>
        </Container>
      </section>

      {/* Program Cards */}
      <section className="py-16 sm:py-20 bg-[#FAF9F6]">
        <Container>
          <div className="space-y-4 sm:space-y-5">
            {programs.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7 hover:border-emerald-700/40 hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 shadow-xs"
                >
                  <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-100 shrink-0 self-start">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-100">
                        {p.tag}
                      </span>
                    </div>
                    <h2 className="font-serif text-lg sm:text-xl font-normal text-slate-900">{p.title}</h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{p.desc}</p>
                  </div>
                  <div className="shrink-0 flex sm:flex-col items-baseline sm:items-end justify-between sm:justify-start gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100 sm:min-w-[100px]">
                    <div className="font-serif text-2xl sm:text-3xl font-normal text-slate-900 tabular-nums">{p.stat}</div>
                    <p className="text-[10px] sm:text-[11px] font-medium text-slate-400 uppercase tracking-wider">{p.unit}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}
