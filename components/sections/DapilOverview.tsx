"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { MapPin, CheckCircle } from "lucide-react";

const dapilKecamatan = [
  {
    nama: "Kecamatan Regol",
    kelurahan: "Ciseureuh, Ancol, Pasirluyu, Balonggede, Ciateul, Pungkur",
    penerima: "1.420+",
    fokus: "Beasiswa PIP & Pelatihan Wirausaha",
  },
  {
    nama: "Kecamatan Astana Anyar",
    kelurahan: "Cibadak, Karanganyar, Nyengseret, Panjunan, Pelindung Hewan",
    penerima: "1.280+",
    fokus: "Kesehatan, BPJS & Bedah Rumah",
  },
  {
    nama: "Kecamatan Bojongloa Kaler",
    kelurahan: "Babakan Asih, Babakan Tarogong, Jamika, Kopo, Suka Asih",
    penerima: "1.310+",
    fokus: "PIP Pendidikan & Bantuan Sosial",
  },
  {
    nama: "Kecamatan Bojongloa Kidul",
    kelurahan: "Cibaduyut, Cibaduyut Kidul, Cibaduyut Wetan, Kebon Lega, Mekarwangi",
    penerima: "1.131+",
    fokus: "Advokasi Sentra Sepatu & KIP Kuliah",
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
            Mencakup 4 kecamatan dan 23 kelurahan di Kota Bandung dengan realisasi program yang merata dan berkelanjutan.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dapilKecamatan.map((kec, idx) => (
            <motion.div
              key={kec.nama}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              transition={{ duration: 0.5, delay: 0.08 * idx, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 hover:border-emerald-300 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between group cursor-default"
            >
              <div>
                <div className="flex items-center gap-2 text-emerald-700 mb-3">
                  <MapPin className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold uppercase tracking-wider">Kota Bandung</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  {kec.nama}
                </h3>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed min-h-[3rem]">
                  {kec.kelurahan}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-semibold text-slate-400">Realisasi</p>
                  <p className="text-base font-black text-emerald-700">{kec.penerima}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-white px-2 py-1 rounded-md border border-slate-200 shadow-2xs">
                  <CheckCircle className="w-3 h-3 text-emerald-600" />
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
