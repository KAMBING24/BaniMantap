"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Award, Ambulance, MessageSquareText, ArrowUpRight, CheckCircle2, Phone } from "lucide-react";

interface PillarsBentoProps {
  agregat?: {
    total?: number;
    byKategori?: Record<string, number>;
  };
}

export function PillarsBento({ agregat }: PillarsBentoProps) {
  const totalPenerima = agregat?.total || 5141;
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
            Tiga Jalan Pelayanan Publik
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Dari Aspirasi Jadi Realisasi Nyata
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Komitmen H. Soni Daniswara bersama Tim BANI MANTAP dan Relawan Bongsor untuk warga Bandung.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid gap-6 md:grid-cols-12">
          {/* Card 1 (Large - 7 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            whileHover={shouldReduceMotion ? undefined : { y: -6 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/5 transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-700 group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  Capaian Legislatif
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                Capaian Advokasi Dewan
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Advokasi beasiswa pendidikan, bedah rumah tidak layak huni (RUTILAHU), hingga pelatihan kewirausahaan dengan data penerima terbuka secara transparan.
              </p>

              {/* Mini Stats Pill */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-emerald-50/50 transition-colors">
                  <p className="text-lg font-black text-emerald-700">4.000+</p>
                  <p className="text-[11px] font-medium text-slate-500">PIP SD - SMA</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-amber-50/50 transition-colors">
                  <p className="text-lg font-black text-amber-600">500+</p>
                  <p className="text-[11px] font-medium text-slate-500">KIP Kuliah</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-slate-100/70 transition-colors">
                  <p className="text-lg font-black text-slate-900">100+</p>
                  <p className="text-[11px] font-medium text-slate-500">Rutilahu & UMKM</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Total {totalPenerima.toLocaleString("id-ID")}+ Penerima Terverifikasi
              </span>
              <Link
                href="/capaian"
                className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 group-hover:translate-x-1.5 transition-transform"
              >
                <span>Lihat Data Lengkap</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Card 2 (5 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            whileHover={shouldReduceMotion ? undefined : { y: -6 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/5 transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-amber-50 text-amber-600 group-hover:scale-110 transition-transform duration-300">
                  <Ambulance className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800">
                  Sejak 2019
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                Relawan Bongsor
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Pendampingan pasien rumah sakit, advokasi BPJS bermasalah, dan layanan armada ambulans gratis siap siaga 24 jam untuk warga tanpa pungutan biaya.
              </p>

              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Ambulans Siaga Pengantaran Pasien</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Pendampingan Rujukan ke RSHS & RSUD</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-amber-800"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Hotline 24 Jam</span>
              </a>
              <Link
                href="/relawan-bongsor"
                className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 group-hover:translate-x-1.5 transition-transform"
              >
                <span>Pelajari Bongsor</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Card 3 (Full 12 cols banner) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-12 rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-900 via-emerald-950 to-slate-950 p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden"
          >
            {/* Ambient Background Flare */}
            <div className="pointer-events-none absolute -right-10 -bottom-10 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />

            <div className="max-w-2xl space-y-2 relative z-10">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <MessageSquareText className="w-4 h-4" />
                <span>Saluran Resmi Konstituen</span>
              </div>
              <h3 className="text-2xl font-bold text-white">
                Aspirasi Warga Ber-Tracking ID
              </h3>
              <p className="text-sm text-slate-300">
                Punya keluhan jalan rusak, lampu PJU mati, atau kendala sekolah? Sampaikan langsung kepada H. Soni Daniswara. Setiap laporan memiliki nomor tiket resmi yang dapat dipantau status penanganannya.
              </p>
            </div>

            <Link href="/aspirasi" className="shrink-0 relative z-10">
              <button className="rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-8 py-3.5 shadow-lg shadow-amber-500/20 text-sm cursor-pointer transition-transform active:scale-95 hover:scale-105">
                Kirim Aspirasi Sekarang
              </button>
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
