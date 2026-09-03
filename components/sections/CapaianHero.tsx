"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Search, ArrowRight, FileCheck2, Database, Building } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CapaianHero({ total = 5141 }: { total?: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden hero-mesh-gradient text-white pt-24 pb-20 sm:pt-28 sm:pb-24 border-b border-emerald-900/60">
      {/* Subtle Architectural Grid Lines */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl space-y-6">
          
          <div className="inline-flex items-center gap-2 rounded-lg border border-amber-400/30 bg-emerald-950/80 px-3.5 py-1.5 text-xs font-semibold text-amber-200/90 shadow-sm backdrop-blur-md">
            <Building className="w-3.5 h-3.5 text-amber-400" />
            <span className="uppercase tracking-wide text-[11px] font-bold">
              Transparansi Publik · Data Realisasi Advokasi Dewan (2024–2026)
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-[1.12]">
              Rekapitulasi Capaian & Advokasi Kebijakan
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-2xl">
              Publikasi data terbuka penyaluran beasiswa pendidikan PIP/KIP, program bedah rumah (RUTILAHU), dan pemberdayaan ekonomi warga Bojongloa Kaler, Astana Anyar, dan Regol yang terverifikasi Surat Keputusan (SK) resmi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link href="/capaian/cek-pip">
              <Button
                size="lg"
                className="rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-7 shadow-md gap-2 cursor-pointer transition-transform active:scale-95"
              >
                <Search className="w-4 h-4" />
                <span>Cek Nama di SK</span>
              </Button>
            </Link>
            <a href="#analitik-data">
              <Button
                size="lg"
                variant="outline"
                className="rounded-xl border-white/20 bg-white/5 hover:bg-white/15 text-white font-medium px-6 gap-2 cursor-pointer transition-colors"
              >
                <Database className="w-4 h-4 text-emerald-400" />
                <span>Eksplorasi Data Wilayah</span>
              </Button>
            </a>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4 text-emerald-400" />
              <span>{total.toLocaleString("id-ID")}+ Penerima By Name By Address Terverifikasi</span>
            </span>
            <span>·</span>
            <span>Privasi NIK Terproteksi SHA-256</span>
          </div>

        </div>
      </div>
    </section>
  );
}
