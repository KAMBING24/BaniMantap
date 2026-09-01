"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero({ total = 5141 }: { total?: number }) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Baraya Soni Mantap · PKB Dapil 5
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">H. Soni Daniswara</h1>
          <p className="mt-2 text-sm text-white/60">Komisi IV · Ketua Badan Kehormatan · DPRD Kota Bandung 2024–2029</p>
          <div className="mt-6 grid max-w-md grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-4 text-center">
            <div>
              <div className="text-2xl font-bold">{total.toLocaleString("id-ID")}+</div>
              <div className="mt-0.5 text-[11px] uppercase tracking-wider text-white/40">Penerima SK</div>
            </div>
            <div>
              <div className="text-2xl font-bold">9.362</div>
              <div className="mt-0.5 text-[11px] uppercase tracking-wider text-white/40">Suara</div>
            </div>
            <div>
              <div className="text-2xl font-bold">2019</div>
              <div className="mt-0.5 text-[11px] uppercase tracking-wider text-white/40">Bongsor</div>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/capaian/cek-pip">
              <Button size="lg" className="rounded-full bg-emerald-600 hover:bg-emerald-500 cursor-pointer">
                Cek PIP / KIP
              </Button>
            </Link>
            <Link href="/aspirasi">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-white/20 bg-transparent text-white hover:bg-white hover:text-slate-900"
              >
                Lapor Aspirasi
              </Button>
            </Link>
          </div>
        </div>
        <motion.img
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          src="/images/soni-hero.png"
          alt="H. Soni Daniswara"
          className="mx-auto h-[420px] w-auto max-w-[420px] object-contain lg:h-[520px]"
        />
      </div>
    </section>
  );
}
