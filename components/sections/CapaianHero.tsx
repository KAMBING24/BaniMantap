"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Search, ArrowRight, FileCheck2, Database } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CapaianHero({ total = 5141 }: { total?: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden hero-mesh-gradient text-white pt-12 pb-20 lg:pt-16 lg:pb-28">
      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-10 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/60 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 shadow-sm backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Transparansi Publik · Data Realisasi Advokasi Dewan (2024–2026)</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white leading-tight">
              Rekapitulasi Capaian & Advokasi Kebijakan
            </h1>
            <p className="text-base sm:text-lg font-medium text-emerald-200/90 leading-relaxed max-w-2xl">
              Publikasi data terbuka penyaluran beasiswa pendidikan, program bedah rumah (Rutilahu), dan pemberdayaan ekonomi warga Dapil 5 Kota Bandung yang terverifikasi Surat Keputusan (SK) resmi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link href="/capaian/cek-pip">
              <Button
                size="lg"
                className="rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-7 shadow-lg shadow-amber-500/20 gap-2 cursor-pointer transition-transform active:scale-95"
              >
                <Search className="w-4 h-4" />
                <span>Cek Nama di SK</span>
              </Button>
            </Link>
            <a href="#analitik-data">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-white/25 bg-white/5 hover:bg-white/15 text-white font-semibold px-6 gap-2 cursor-pointer transition-colors"
              >
                <Database className="w-4 h-4 text-emerald-400" />
                <span>Eksplorasi Data Wilayah</span>
              </Button>
            </a>
          </div>

          <div className="pt-4 flex items-center gap-4 text-xs text-slate-300">
            <span className="flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4 text-emerald-400" />
              <span>{total.toLocaleString("id-ID")}+ Penerima By Name By Address</span>
            </span>
            <span>·</span>
            <span>Privasi NIK Terproteksi Hash</span>
          </div>
        </div>
      </div>
    </section>
  );
}
