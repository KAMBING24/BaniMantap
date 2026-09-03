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
    <section className="py-16 sm:py-24 bg-white border-b border-stone-200">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-4 sm:gap-6"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-800">
              Wilayah Pengabdian Dapil 5
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-900">
              Cakupan Sebaran Manfaat
            </h2>
            <div className="mt-3 h-0.5 w-12 bg-amber-600/80" />
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed font-normal">
            Mencakup 3 kecamatan wilayah konstituen Dapil 5 Kota Bandung (Bojongloa Kaler, Astana Anyar, dan Regol) dengan realisasi program yang merata dan transparan.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {dapilKecamatan.map((kec, idx) => (
            <motion.div
              key={kec.nama}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.08 * idx }}
              className="rounded-2xl border border-stone-200 bg-stone-50/40 p-5 sm:p-7 hover:border-emerald-700/40 hover:bg-white hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1.5 text-emerald-800 mb-2.5 text-xs font-bold tracking-wider uppercase">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Dapil 5 · Kota Bandung</span>
                </div>
                <h3 className="font-serif text-xl font-normal text-slate-900">
                  {kec.nama}
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed min-h-[2.5rem]">
                  {kec.kelurahan}
                </p>
                <div className="mt-4 p-3 rounded-xl bg-white border border-stone-200/70">
                  <p className="text-xs font-semibold text-emerald-900">{kec.fokus}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-200/80 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Total Realisasi</p>
                  <p className="text-lg font-black text-slate-900 tabular-nums">{kec.penerima}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-700" />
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
