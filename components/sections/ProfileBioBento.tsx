"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { User, GraduationCap, MapPin, Scale, HeartPulse } from "lucide-react";

export function ProfileBioBento() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200/80 overflow-hidden">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Amanah & Rekam Jejak
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Identitas & Penugasan Legislatif
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Mengenal lebih dekat figur H. Soni Daniswara, S.E. serta tanggung jawab yang diemban di parlemen Kota Bandung.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-12">
          {/* Card 1: Biodata & Pendidikan (4 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            whileHover={shouldReduceMotion ? undefined : { y: -6 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm hover:border-emerald-300 hover:shadow-xl hover:shadow-slate-900/5 transition-all flex flex-col justify-between cursor-default"
          >
            <div>
              <div className="flex items-center gap-2.5 text-emerald-700 mb-5">
                <div className="p-2.5 rounded-2xl bg-emerald-50 text-emerald-700">
                  <User className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Data Pribadi & Latar Belakang</h3>
              </div>

              <dl className="space-y-3.5 text-xs sm:text-sm">
                <div className="border-b border-slate-100 pb-2.5">
                  <dt className="text-slate-400 text-[11px] uppercase font-semibold">Nama Lengkap</dt>
                  <dd className="font-bold text-slate-900 mt-0.5">H. Soni Daniswara, S.E.</dd>
                </div>
                <div className="border-b border-slate-100 pb-2.5">
                  <dt className="text-slate-400 text-[11px] uppercase font-semibold">Tempat, Tanggal Lahir</dt>
                  <dd className="font-medium text-slate-800 mt-0.5">Bandung, 21 Januari 1981</dd>
                </div>
                <div className="border-b border-slate-100 pb-2.5">
                  <dt className="text-slate-400 text-[11px] uppercase font-semibold">Pendidikan Terakhir</dt>
                  <dd className="font-medium text-slate-800 mt-0.5 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-emerald-600" />
                    <span>Sarjana Ekonomi (S.E.)</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400 text-[11px] uppercase font-semibold">Afiliasi Politik</dt>
                  <dd className="font-semibold text-emerald-800 mt-0.5">Partai Kebangkitan Bangsa (PKB)</dd>
                </div>
              </dl>
            </div>
          </motion.div>

          {/* Card 2: Wilayah Amanah Dapil 5 (4 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            whileHover={shouldReduceMotion ? undefined : { y: -6 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm hover:border-emerald-300 hover:shadow-xl hover:shadow-slate-900/5 transition-all flex flex-col justify-between cursor-default"
          >
            <div>
              <div className="flex items-center gap-2.5 text-emerald-700 mb-5">
                <div className="p-2.5 rounded-2xl bg-amber-50 text-amber-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Wilayah Dapil 5</h3>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                Mewakili 4 kecamatan sentra aktivitas masyarakat dan industri kreatif di Kota Bandung:
              </p>

              <div className="mt-4 space-y-2.5">
                {[
                  { name: "Kecamatan Regol", sub: "Pusat perdagangan & pendidikan" },
                  { name: "Kecamatan Astana Anyar", sub: "Kawasan heritage & UMKM" },
                  { name: "Kecamatan Bojongloa Kaler", sub: "Kawasan pemukiman padat produktif" },
                  { name: "Kecamatan Bojongloa Kidul", sub: "Sentra industri sepatu Cibaduyut" },
                ].map((kec) => (
                  <div key={kec.name} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-colors">
                    <p className="text-xs font-bold text-slate-900">{kec.name}</p>
                    <p className="text-[10px] text-slate-500">{kec.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 3: Peran Dewan - BK & Komisi IV (4 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            whileHover={shouldReduceMotion ? undefined : { y: -6 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4 rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-900 via-emerald-950 to-slate-950 p-7 text-white shadow-xl flex flex-col justify-between cursor-default"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-amber-400">
                <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md">
                  <Scale className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Amanah Parlemen</h3>
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 hover:border-amber-400/40 transition-colors">
                  <div className="flex items-center gap-1.5 text-amber-300 font-bold text-xs uppercase tracking-wide">
                    <Scale className="w-3.5 h-3.5" />
                    <span>Ketua Badan Kehormatan</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    Memimpin penegakan disiplin, etika, dan marwah kehormatan 50 anggota DPRD Kota Bandung.
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 hover:border-emerald-400/40 transition-colors">
                  <div className="flex items-center gap-1.5 text-emerald-300 font-bold text-xs uppercase tracking-wide">
                    <HeartPulse className="w-3.5 h-3.5" />
                    <span>Anggota Komisi IV</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    Mengawal urusan Pendidikan (PIP/KIP), Kesehatan (BPJS/RS), Sosial (Rutilahu), dan Perlindungan Anak.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
