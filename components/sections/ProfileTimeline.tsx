import { Container } from "@/components/layout/Container";
import { Briefcase, HeartHandshake, Shield, Vote, Scale, Activity } from "lucide-react";

const milestones = [
  {
    year: "2014–2022",
    title: "Pengusaha Online & Ekonomi Kerakyatan",
    desc: "Membangun Soniraflionlineshop BDG, menggerakkan jejaring UMKM lokal dan rantai pasok ekonomi digital di Kota Bandung.",
    icon: Briefcase,
    badge: "Kewirausahaan",
  },
  {
    year: "2019",
    title: "Inisiasi Gerakan Relawan Bongsor",
    desc: "Mendirikan wadah pendampingan kesehatan warga kurang mampu, penyediaan ambulans gratis 24 jam, dan bank data pelayanan by name by address.",
    icon: HeartHandshake,
    badge: "Advokasi Sosial",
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
    badge: "Pimpinan Lembaga",
  },
  {
    year: "2025–2026",
    title: "Aksi Strategis Pendidikan, BPJS & Infrastruktur",
    desc: "Mengawal realisasi 5.141+ beasiswa PIP/KIP, audiensi Mobile JKN bagi lansia, advokasi sarana sekolah, dan perlindungan psikologi anak.",
    icon: Activity,
    badge: "Kerja Nyata Parlemen",
  },
];

export function ProfileTimeline() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200/80">
      <Container>
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Linimasa Rekam Jejak
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Perjalanan & Linimasa Pengabdian
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Dari dunia usaha kerakyatan, advokasi kemanusiaan akar rumput, hingga memegang amanah konstituen di parlemen.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l-2 border-emerald-200 space-y-10 max-w-4xl">
          {milestones.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div key={m.year} className="relative group">
                {/* Timeline Node Point */}
                <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-700 text-white ring-4 ring-slate-50 shadow-md group-hover:scale-110 group-hover:bg-amber-500 transition-all">
                  <Icon className="w-4 h-4" />
                </div>

                {/* Timeline Content Card */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-black text-amber-600 bg-amber-50 border border-amber-200/80 px-3 py-1 rounded-full">
                      {m.year}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      {m.badge}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
