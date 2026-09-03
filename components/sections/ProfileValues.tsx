"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { ShieldCheck, HeartPulse, GraduationCap, Users2 } from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Transparansi Tanpa Pamrih",
    desc: "Setiap penyaluran beasiswa dan bantuan bedah rumah dapat diakses by name by address dengan bukti SK resmi.",
    tag: "Akuntabilitas",
  },
  {
    icon: HeartPulse,
    title: "Advokasi Kesehatan Kerakyatan",
    desc: "Melalui Relawan Bongsor, memastikan warga kurang mampu mendapat akses rujukan rumah sakit dan layanan ambulans gratis.",
    tag: "Kemanusiaan",
  },
  {
    icon: GraduationCap,
    title: "Kawal Masa Depan Pendidikan",
    desc: "Memperjuangkan kuota beasiswa PIP dan KIP Kuliah agar tidak ada anak di Dapil 5 yang putus sekolah karena biaya.",
    tag: "Generasi Penerus",
  },
  {
    icon: Users2,
    title: "Hadir Langsung di Tengah Warga",
    desc: "Membuka pintu Rumah Aspirasi dan turun langsung ke pemukiman warga untuk mendengar persoalan nyata dari akar rumput.",
    tag: "Kedekatan",
  },
];

export function ProfileValues() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-20 bg-white overflow-hidden">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Nilai & Komitmen
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            4 Prinsip Pengabdian BANI MANTAP
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Landasan etika dan semangat perjuangan dalam setiap kebijakan serta langkah pengabdian untuk warga.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={v.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.5, delay: 0.08 * idx, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-slate-200 bg-slate-50/50 p-6 hover:border-emerald-300 hover:bg-white hover:shadow-xl hover:shadow-slate-900/5 transition-all flex flex-col justify-between group cursor-default"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-700 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-2.5 py-0.5 rounded-full">
                      {v.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {v.desc}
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
