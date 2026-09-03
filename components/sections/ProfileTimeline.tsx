"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Briefcase, HeartHandshake, Shield, Vote, Scale, Activity } from "lucide-react";

const milestones = [
  {
    year: "2014–2022",
    title: "Pengusaha Online & Ekonomi Kerakyatan",
    desc: "Membangun Soniraflionlineshop BDG, menggerakkan jejaring UMKM lokal dan rantai pasok ekonomi digital di Kota Bandung.",
    icon: Briefcase,
    badge: "Kewirausahaan Mandiri",
  },
  {
    year: "2019",
    title: "Inisiasi Gerakan Relawan Bongsor",
    desc: "Mendirikan wadah pendampingan kesehatan warga kurang mampu, penyediaan ambulans gratis 24 jam, dan bank data pelayanan by name by address.",
    icon: HeartHandshake,
    badge: "Advokasi Kemanusiaan",
  },
  {
    year: "2019–Sekarang",
    title: "Pengurus Pusat TESPOIN",
    desc: "Dipercaya sebagai Wakil Ketua Umum TESPOIN Indonesia & Pembina Wilayah Jawa Barat dalam pengembangan komunitas dan teknisi teknologi ponsel.",
    icon: Shield,
    badge: "Organisasi Nasional",
  },
  {
    year: "Februari 2024",
    title: "Mandat Konstituen: 9.362 Suara Sah",
    desc: "Maju melalui Partai Kebangkitan Bangsa (PKB) di Dapil 5 dan meraih perolehan 9.362 suara sah — suara terbanyak di daerah pemilihan.",
    icon: Vote,
    badge: "Pemilu Legislatif",
  },
  {
    year: "September 2024",
    title: "Pelantikan & Amanah Ketua Badan Kehormatan",
    desc: "Resmi dilantik sebagai Anggota DPRD Kota Bandung 2024–2029 dan terpilih memimpin Badan Kehormatan (BK) DPRD Kota Bandung.",
    icon: Scale,
    badge: "Pimpinan Kehormatan",
  },
  {
    year: "2025–2026",
    title: "Aksi Strategis Pendidikan, BPJS & Infrastruktur",
    desc: "Mengawal realisasi 5.141+ beasiswa PIP/KIP, audiensi Mobile JKN bagi lansia, advokasi sarana sekolah, dan perlindungan psikologi anak.",
    icon: Activity,
    badge: "Kerja Parlemen",
  },
];

export function ProfileTimeline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-16 sm:py-24 bg-[#FAF9F6] border-b border-stone-200 overflow-x-hidden">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-800">
            Linimasa Rekam Jejak
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-900">
            Perjalanan & Linimasa Pengabdian
          </h2>
          <div className="mt-3.5 h-0.5 w-16 bg-amber-600/80" />
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Dari dunia usaha kerakyatan, advokasi kemanusiaan akar rumput, hingga memegang amanah konstituen di parlemen Kota Bandung.
          </p>
        </div>

        {/* Timeline Container with safe mobile offset */}
        <div className="relative ml-3 sm:ml-4 pl-6 sm:pl-8 border-l-2 border-stone-300 space-y-8 sm:space-y-10 max-w-4xl">
          {milestones.map((m, idx) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.year}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: 0.05 * idx }}
                className="relative group"
              >
                {/* Node marker: perfectly aligned on the line without overflow */}
                <div className="absolute -left-[37px] sm:-left-[43px] top-1 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl bg-emerald-900 text-white ring-4 ring-[#FAF9F6] shadow-2xs">
                  <Icon className="w-3.5 h-3.5 text-amber-300" />
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7 shadow-xs hover:border-emerald-700/40 hover:shadow-md transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200/80 px-2.5 py-0.5 rounded-md">
                      {m.year}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      {m.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-normal text-slate-900 mt-1">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {m.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
