import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { Ambulance, Database, Users, Phone, ShieldCheck } from "lucide-react";

const layanan = [
  {
    num: "01",
    icon: Database,
    title: "Bank Data By Name By Address",
    desc: "Arsip lengkap data penerima manfaat yang terverifikasi — targeting tepat sasaran dengan validasi silang antar program beasiswa dan bantuan sosial.",
    tag: "Data & Validasi",
  },
  {
    num: "02",
    icon: Ambulance,
    title: "Armada Ambulans BANI & MOSIWA 09",
    desc: "Pengantaran pasien darurat, pendampingan rujukan rumah sakit (RSHS, RSUD), dan advokasi kendala BPJS Kesehatan di wilayah Dapil 5 dan sekitarnya.",
    tag: "Pelayanan Medis",
  },
  {
    num: "03",
    icon: Users,
    title: "988 Kegiatan Sosial Aktif (2026)",
    desc: "Jemput pasien, ambulans BANI, berita kehilangan, pengantaran jenazah, dan pendampingan kesehatan warga kurang mampu secara rutin.",
    tag: "Aksi Lapangan",
  },
];

export default function BongsorPage() {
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
              Relawan Bongsor · Sejak 2019
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-[1.15]">
              Bojongloa Kaler Sosial Respon
            </h1>
            <p className="text-xs sm:text-base text-slate-300 leading-relaxed font-normal max-w-xl">
              Gerakan kesetiakawanan sosial akar rumput yang mendampingi warga saat darurat medis. Bank data by name by address — basis dukungan H. Soni di lapangan sejak sebelum menjadi anggota dewan.
            </p>
          </div>
        </Container>
      </section>

      {/* Layanan Grid */}
      <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-stone-200">
        <Container>
          <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
            {layanan.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7 hover:border-emerald-700/40 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4 sm:mb-5">
                      <span className="font-serif text-2xl font-bold text-amber-600/80">{item.num}</span>
                      <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-100">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-100">
                      {item.tag}
                    </span>
                    <h2 className="mt-3.5 font-serif text-lg sm:text-xl font-normal text-slate-900 leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Audiensi Pull-Quote */}
      <section className="py-14 sm:py-16 bg-white border-b border-stone-200">
        <Container>
          <div className="max-w-3xl mx-auto">
            <blockquote className="relative border-l-2 sm:border-l-3 border-amber-500 pl-4 sm:pl-6">
              <p className="font-serif text-base sm:text-xl text-slate-800 leading-relaxed italic">
                &ldquo;Audiensi 7 Januari 2025 di Ruang Paripurna DPRD Kota Bandung — membahas kendala BPJS, Mobile JKN lansia, dan jam operasional puskesmas. Seluruh temuan ditindaklanjuti ke dinas terkait.&rdquo;
              </p>
              <footer className="mt-3 text-xs font-bold text-slate-500 uppercase tracking-wider">
                Catatan Audiensi Relawan Bongsor
              </footer>
            </blockquote>
          </div>
        </Container>
      </section>

      {/* CTA Hotline */}
      <section className="py-14 sm:py-16 bg-[#FAF9F6]">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-8 rounded-2xl border border-stone-200 bg-white shadow-xs">
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-100 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-normal text-slate-900">Butuh Ambulans Darurat?</h3>
                <p className="text-xs text-slate-500 mt-0.5">Layanan gratis 24 jam tanpa biaya sepeser pun</p>
              </div>
            </div>
            <a
              href="https://wa.me/6281234567890?text=Halo%20Relawan%20Bongsor,%20saya%20butuh%20ambulans%20darurat"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button className="w-full sm:w-auto min-h-[48px] rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold px-6 gap-2 cursor-pointer text-xs sm:text-sm">
                <Phone className="w-3.5 h-3.5" />
                <span>Hubungi 0812-3456-7890</span>
              </Button>
            </a>
          </div>
        </Container>
      </section>
    </div>
  );
}
