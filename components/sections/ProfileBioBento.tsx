"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { User, GraduationCap, MapPin, Scale, HeartPulse, CheckCircle2 } from "lucide-react";

export function ProfileBioBento() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-16 sm:py-24 bg-[#FAF9F6] border-b border-stone-200">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-800">
            Dossier Kepemimpinan
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-900">
            Identitas & Penugasan Legislatif
          </h2>
          <div className="mt-3.5 h-0.5 w-16 bg-amber-600/80" />
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Profil resmi H. Soni Daniswara, S.E. serta tanggung jawab kenegaraan yang diamanahkan di DPRD Kota Bandung periode 2024–2029.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
          
          {/* Panel 1: Data Pribadi & Latar Belakang */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7 shadow-xs flex flex-col justify-between hover:border-emerald-700/40 hover:shadow-md transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-800">
                  Data Pribadi & Latar Belakang
                </span>
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-800">
                  <User className="w-4 h-4" />
                </div>
              </div>

              <dl className="mt-5 space-y-3.5 text-xs sm:text-sm">
                <div className="border-b border-stone-100 pb-2.5">
                  <dt className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Nama Lengkap & Gelar</dt>
                  <dd className="font-serif text-base sm:text-lg font-normal text-slate-900 mt-0.5">H. Soni Daniswara, S.E.</dd>
                </div>
                <div className="border-b border-stone-100 pb-2.5">
                  <dt className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Tempat & Tanggal Lahir</dt>
                  <dd className="font-semibold text-slate-800 mt-0.5">Bandung, 21 Januari 1981</dd>
                </div>
                <div className="border-b border-stone-100 pb-2.5">
                  <dt className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Pendidikan Formal</dt>
                  <dd className="font-semibold text-slate-800 mt-0.5 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Sarjana Ekonomi (S.E.)</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Afiliasi Politik</dt>
                  <dd className="font-bold text-emerald-900 mt-0.5">Partai Kebangkitan Bangsa (PKB)</dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 pt-4 border-t border-stone-100 flex items-center gap-1.5 text-xs text-slate-500">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Dokumen profil resmi terdaftar</span>
            </div>
          </motion.div>

          {/* Panel 2: Wilayah Amanah Dapil 5 */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7 shadow-xs flex flex-col justify-between hover:border-emerald-700/40 hover:shadow-md transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-700">
                  Wilayah Konstituen
                </span>
                <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
                  <MapPin className="w-4 h-4" />
                </div>
              </div>

              <h3 className="mt-5 font-serif text-xl sm:text-2xl text-slate-900 font-normal">
                Daerah Pemilihan 5 (Dapil 5)
              </h3>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                Mewakili 3 kecamatan sentra aktivitas sosial, budaya, dan perekonomian warga di Kota Bandung:
              </p>

              <div className="mt-4 space-y-2 text-xs">
                {[
                  { name: "Kecamatan Bojongloa Kaler", sub: "5 Kelurahan · Kawasan padat produktif" },
                  { name: "Kecamatan Astana Anyar", sub: "5 Kelurahan · Sentra perdagangan & UMKM" },
                  { name: "Kecamatan Regol", sub: "6 Kelurahan · Fasilitas publik & pendidikan" },
                ].map((kec) => (
                  <div key={kec.name} className="p-2.5 sm:p-3 rounded-xl bg-stone-50 border border-stone-200/60">
                    <p className="font-bold text-slate-900">{kec.name}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{kec.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-stone-100 text-xs font-semibold text-slate-500">
              Total 16 Kelurahan Resmi
            </div>
          </motion.div>

          {/* Panel 3: Amanah Parlemen (BK & Komisi IV) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7 shadow-xs flex flex-col justify-between hover:border-emerald-700/40 hover:shadow-md transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-700">
                  Penugasan Parlemen
                </span>
                <div className="p-2 rounded-xl bg-slate-100 text-slate-800">
                  <Scale className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-5 space-y-3.5">
                <div className="p-3.5 sm:p-4 rounded-xl bg-stone-50 border border-stone-200/70">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 uppercase tracking-wide">
                    <Scale className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Ketua Badan Kehormatan</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    Memimpin penegakan tata tertib, etika moral, disiplin, dan marwah kehormatan 50 anggota DPRD Kota Bandung.
                  </p>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-stone-50 border border-stone-200/70">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 uppercase tracking-wide">
                    <HeartPulse className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Anggota Komisi IV</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    Mengawal urusan Pendidikan (PIP & KIP Kuliah), Kesehatan (BPJS & RSUD), Kesejahteraan Sosial (Rutilahu), dan Perlindungan Anak.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-stone-100 text-xs font-semibold text-slate-500">
              Periode Penugasan: 2024–2029
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
