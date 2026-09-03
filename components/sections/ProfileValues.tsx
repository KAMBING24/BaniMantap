"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { ShieldCheck, HeartPulse, GraduationCap, Users2 } from "lucide-react";

const values = [
  {
    num: "01",
    icon: ShieldCheck,
    title: "Transparansi Tanpa Pamrih",
    desc: "Setiap penyaluran beasiswa dan bantuan bedah rumah dapat diakses by name by address dengan bukti SK resmi.",
    tag: "Akuntabilitas Publik",
  },
  {
    num: "02",
    icon: HeartPulse,
    title: "Advokasi Kesehatan Kerakyatan",
    desc: "Melalui Relawan Bongsor, memastikan warga kurang mampu mendapat akses rujukan rumah sakit dan layanan ambulans gratis 24 jam.",
    tag: "Kemanusiaan",
  },
  {
    num: "03",
    icon: GraduationCap,
    title: "Kawal Masa Depan Pendidikan",
    desc: "Memperjuangkan kuota beasiswa PIP dan KIP Kuliah agar tidak ada anak di Dapil 5 yang putus sekolah karena biaya.",
    tag: "Generasi Penerus",
  },
  {
    num: "04",
    icon: Users2,
    title: "Hadir Langsung di Tengah Warga",
    desc: "Membuka pintu Rumah Aspirasi dan turun langsung ke pemukiman warga untuk mendengar persoalan nyata dari akar rumput.",
    tag: "Kedekatan Rakyat",
  },
];

export function ProfileValues() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-stone-200">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-800">
            Piagam Integritas
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-900">
            4 Prinsip Pengabdian BANI MANTAP
          </h2>
          <div className="mt-3.5 h-0.5 w-16 bg-amber-600/80" />
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Landasan etika dan komitmen perjuangan kenegaraan dalam setiap perumusan kebijakan serta kerja advokasi untuk masyarakat.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={v.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: 0.06 * idx }}
                className="rounded-2xl border border-stone-200 bg-stone-50/40 p-5 sm:p-6 hover:border-emerald-700/40 hover:bg-white hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif text-2xl font-bold text-amber-600/80">
                      {v.num}
                    </span>
                    <div className="p-2.5 rounded-xl bg-white border border-stone-200 text-emerald-800 shadow-2xs">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-100">
                    {v.tag}
                  </span>

                  <h3 className="mt-3 font-serif text-lg font-normal text-slate-900 leading-snug">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed font-normal">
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
