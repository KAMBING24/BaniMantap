"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Award, Ambulance, MessageSquareText, ArrowRight, CheckCircle2, Phone } from "lucide-react";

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
    <section className="py-16 sm:py-24 bg-[#FAF9F6] border-b border-stone-200">
      <Container>
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-800">
            Tiga Jalan Pelayanan Publik
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-900 leading-[1.2]">
            Dari Suara Konstituen Menjadi Bukti Nyata di Lapangan.
          </h2>
          <div className="mt-3.5 h-0.5 w-16 bg-amber-600/80" />
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Bukan sekadar retorika parlemen, H. Soni Daniswara bersama Tim BANI MANTAP dan Relawan Bongsor mendedikasikan tiga pilar kerja nyata untuk warga Dapil 5 Kota Bandung.
          </p>
        </div>

        {/* 3 Balanced Editorial Columns */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
          
          {/* Pilar 1: Capaian Advokasi Dewan */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs flex flex-col justify-between hover:border-emerald-700/40 hover:shadow-md transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-stone-100">
                <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-800">
                  Pilar I · Legislatif
                </span>
                <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800">
                  <Award className="w-5 h-5" />
                </div>
              </div>

              <h3 className="mt-5 sm:mt-6 font-serif text-2xl text-slate-900 font-normal">
                Capaian Advokasi Dewan
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Penyaluran beasiswa pendidikan PIP SD–SMA, KIP Kuliah perguruan tinggi, serta bantuan bedah rumah tidak layak huni (RUTILAHU) dengan basis data SK kementerian resmi by name by address.
              </p>

              {/* Data Ledger Summary */}
              <div className="mt-5 p-3.5 sm:p-4 rounded-xl bg-stone-50 border border-stone-200/60 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Realisasi Beasiswa PIP:</span>
                  <span className="font-bold text-slate-900">3.703+ Siswa</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">KIP Kuliah & Ekraf:</span>
                  <span className="font-bold text-slate-900">880+ Penerima</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">RUTILAHU / Bedah Rumah:</span>
                  <span className="font-bold text-slate-900">977 Rumah</span>
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 pt-5 border-t border-stone-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                {totalPenerima.toLocaleString("id-ID")}+ Penerima
              </span>
              <Link
                href="/capaian"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-2 py-1 text-xs font-bold text-emerald-800 hover:text-emerald-700 transition-colors"
              >
                <span>Buka Data Ledger</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Pilar 2: Relawan Bongsor */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs flex flex-col justify-between hover:border-emerald-700/40 hover:shadow-md transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-stone-100">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-700">
                  Pilar II · Kemanusiaan
                </span>
                <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700">
                  <Ambulance className="w-5 h-5" />
                </div>
              </div>

              <h3 className="mt-5 sm:mt-6 font-serif text-2xl text-slate-900 font-normal">
                Relawan Bongsor
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Gerakan kesetiakawanan sosial sejak 2019 yang mendampingi warga saat darurat medis: armada ambulans gratis, advokasi rujukan rumah sakit (RSHS, RSUD), hingga penyelesaian kendala BPJS Kesehatan.
              </p>

              <div className="mt-5 space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-stone-50 border border-stone-200/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Ambulans Siaga Pengantaran Pasien 24 Jam</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-stone-50 border border-stone-200/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Pendampingan Rujukan & Advokasi Pasien Dhuafa</span>
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 pt-5 border-t border-stone-100 flex items-center justify-between">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-2 py-1 text-xs font-bold text-amber-800 hover:text-amber-700"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Hotline 24 Jam</span>
              </a>
              <Link
                href="/relawan-bongsor"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-2 py-1 text-xs font-bold text-emerald-800 hover:text-emerald-700 transition-colors"
              >
                <span>Pelajari Bongsor</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Pilar 3: Saluran Aspirasi Warga */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs flex flex-col justify-between hover:border-emerald-700/40 hover:shadow-md transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-stone-100">
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-600">
                  Pilar III · Konstituen
                </span>
                <div className="p-2.5 rounded-xl bg-slate-100 text-slate-800">
                  <MessageSquareText className="w-5 h-5" />
                </div>
              </div>

              <h3 className="mt-5 sm:mt-6 font-serif text-2xl text-slate-900 font-normal">
                Aspirasi Warga
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Pintu pelaporan resmi bagi warga Bojongloa Kaler, Astana Anyar, dan Regol. Setiap aduan publik diterbitkan nomor tiket registrasi agar dapat dipantau pengawalannya secara transparan ke dinas terkait.
              </p>

              <div className="mt-5 p-3.5 sm:p-4 rounded-xl bg-stone-50 border border-stone-200/60 text-xs text-slate-600 space-y-1">
                <p className="font-semibold text-slate-800 mb-1">Cakupan Aduan Resmi:</p>
                <p>• Infrastruktur lingkungan & perbaikan jalan</p>
                <p>• Kendala ijazah tertahan & zonasi sekolah</p>
                <p>• Fasilitas penerangan jalan (PJU) & drainase</p>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 pt-5 border-t border-stone-100">
              <Link href="/aspirasi" className="block w-full">
                <Button className="w-full min-h-[44px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-4 text-xs transition-colors cursor-pointer">
                  Kirim Aspirasi Sekarang
                </Button>
              </Link>
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
