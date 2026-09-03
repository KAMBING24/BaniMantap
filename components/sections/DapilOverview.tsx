"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { MapPin, CheckCircle } from "lucide-react";

const dapilKecamatan = [
  {
    nama: "Kecamatan Bojongloa Kaler",
    kelurahan: "Babakan Asih, Babakan Tarogong, Jamika, Kopo, Suka Asih",
    penerima: "1.800+",
    fokus: "Beasiswa PIP Pendidikan & Bantuan Sosial",
  },
  {
    nama: "Kecamatan Astana Anyar",
    kelurahan: "Cibadak, Karanganyar, Nyengseret, Panjunan, Pelindung Hewan",
    penerima: "1.650+",
    fokus: "Kesehatan, BPJS & Bedah Rumah (RUTILAHU)",
  },
  {
    nama: "Kecamatan Regol",
    kelurahan: "Ciseureuh, Ancol, Pasirluyu, Balonggede, Ciateul, Pungkur",
    penerima: "1.691+",
    fokus: "Beasiswa PIP, KIP Kuliah & Pelatihan Wirausaha",
  },
];

export function DapilOverview() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-20 bg-white overflow-hidden">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              Wilayah Pengabdian Dapil 5
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Cakupan Sebaran Manfaat
            </h2>
          </div>
          <p className="text-sm text-slate-500 max-w-md">
            Mencakup 3 kecamatan wilayah konstituen Dapil 5 Kota Bandung (Bojongloa Kaler, Astana Anyar, dan Regol) dengan realisasi program yang merata dan transparan.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {dapilKecamatan.map((kec, idx) => (
            <motion.div
              key={kec.nama}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              transition={{ duration: 0.5, delay: 0.08 * idx, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl border border-slate-200 bg-slate-50/50 p-7 hover:border-emerald-300 hover:bg-white hover:shadow-xl hover:shadow-emerald-900/5 transition-all flex flex-col justify-between group cursor-default"
            >
              <div>
                <div className="flex items-center gap-2 text-emerald-700 mb-3">
                  <MapPin className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold uppercase tracking-wider">Dapil 5 · Kota Bandung</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  {kec.nama}
                </h3>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed min-h-[3rem]">
                  {kec.kelurahan}
                </p>
                <div className="mt-3 p-2.5 rounded-xl bg-white border border-slate-200/80">
                  <p className="text-[11px] font-semibold text-emerald-800">{kec.fokus}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-semibold text-slate-400">Realisasi</p>
                  <p className="text-lg font-black text-emerald-700">{kec.penerima}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-white px-2.5 py-1 rounded-md border border-slate-200 shadow-2xs">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  Terverifikasi
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
