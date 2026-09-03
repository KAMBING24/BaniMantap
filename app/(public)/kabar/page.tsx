import { Container } from "@/components/layout/Container";
import { CalendarDays, School, Stethoscope } from "lucide-react";

const items = [
  {
    date: "7 Januari 2025",
    icon: Stethoscope,
    title: "Audiensi Relawan Bongsor di Ruang Paripurna DPRD",
    desc: "Membahas kendala BPJS, aksesibilitas Mobile JKN bagi lansia, dan jam operasional puskesmas. Hadir Dr. Dery Jamaludin Basari dan perwakilan dinas kesehatan. Seluruh temuan ditindaklanjuti ke BPJS dan Dinkes Kota Bandung.",
    tag: "Audiensi Resmi",
  },
  {
    date: "Oktober 2024",
    icon: Stethoscope,
    title: "Monitoring Puskesmas Babakan Tarogong",
    desc: "Sorotan kondisi fasilitas puskesmas yang kurang layak. Tim legislatif melakukan inspeksi langsung dan menyusun rekomendasi perbaikan fasilitas pelayanan kesehatan primer di kecamatan Bojongloa Kaler.",
    tag: "Inspeksi Lapangan",
  },
  {
    date: "Mei 2026",
    icon: School,
    title: "Advokasi Infrastruktur Pendidikan Dapil 5",
    desc: "Mengadvokasi SD dengan 1.000+ siswa yang lahannya bermasalah. Mengusulkan penundaan kebijakan baru ke 2027 dan menginisiasi kerja sama dengan 80 sekolah swasta di wilayah konstituen untuk pemerataan akses pendidikan.",
    tag: "Kebijakan Pendidikan",
  },
];

export default function KabarPage() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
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
              Warta & Agenda Kerja Dewan
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-[1.15]">
              Agenda, Reses & Pernyataan Resmi
            </h1>
            <p className="text-xs sm:text-base text-slate-300 leading-relaxed font-normal max-w-xl">
              Catatan aktivitas reses, audiensi institusional, dan isu strategis yang dibawa ke ranah parlemen oleh H. Soni Daniswara, S.E.
            </p>
          </div>
        </Container>
      </section>

      {/* Timeline Berita */}
      <section className="py-16 sm:py-20 bg-[#FAF9F6]">
        <Container>
          <div className="relative ml-3 sm:ml-4 pl-6 sm:pl-8 border-l-2 border-stone-300 space-y-6 sm:space-y-8 max-w-4xl">
            {items.map((it) => {
              const Icon = it.icon;
              return (
                <div key={it.title} className="relative">
                  {/* Node */}
                  <div className="absolute -left-[37px] sm:-left-[43px] top-1 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl bg-emerald-900 text-white ring-4 ring-[#FAF9F6] shadow-2xs">
                    <Icon className="w-3.5 h-3.5 text-amber-300" />
                  </div>

                  <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7 hover:border-emerald-700/40 hover:shadow-md transition-all duration-300 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200/80 px-2.5 py-0.5 rounded-md flex items-center gap-1.5">
                        <CalendarDays className="w-3 h-3" />
                        {it.date}
                      </span>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        {it.tag}
                      </span>
                    </div>
                    <h2 className="font-serif text-lg sm:text-xl font-normal text-slate-900">{it.title}</h2>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{it.desc}</p>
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
