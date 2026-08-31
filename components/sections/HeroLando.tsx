"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function HeroLando({ total = 5141 }: { total?: number }) {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col overflow-hidden bg-stone-950 text-white">
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        <div className="absolute left-1/2 top-[38%] w-[140%] -translate-x-1/2 -translate-y-1/2 text-center font-black leading-none tracking-[-0.06em]">
          <div className="text-[18vw] text-white/[0.045]">SONI</div>
          <div
            className="-mt-[4vw] text-[18vw] text-transparent"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.06)" }}
          >
            MANTAP
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-stone-950/20 via-transparent to-stone-950" />
      <div className="pointer-events-none absolute right-0 top-0 h-[480px] w-[480px] rounded-full bg-emerald-600/15 blur-[120px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between pt-5 text-[11px] tracking-[0.16em] text-white/40">
          <span>PKB · DAPIL 5</span>
          <span>DPRD KOTA BANDUNG · 2024–2029</span>
        </div>

        <div className="relative mt-4 flex flex-1 items-end justify-center">
          <motion.img
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src="/images/soni-hero.png"
            alt="H. Soni Daniswara"
            className="h-[min(62vh,640px)] w-auto max-w-[min(92vw,520px)] object-contain object-bottom"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-stone-950 via-stone-950/70 to-transparent" />
        </div>
      </div>

      <div className="relative z-20 -mt-24 pb-8 sm:-mt-28">
        <div className="mx-auto max-w-6xl px-5 text-center sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-emerald-400">
              Baraya Soni Mantap
            </p>
            <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              H. Soni Daniswara
            </h1>
            <p className="mt-2 text-sm text-white/55 sm:text-base">
              Komisi IV · Ketua Badan Kehormatan · Fraksi PKB
            </p>
          </motion.div>

          <div className="mx-auto mt-8 grid max-w-lg grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-4">
            <div>
              <div className="text-xl font-bold sm:text-2xl">{total.toLocaleString("id-ID")}+</div>
              <div className="mt-0.5 text-[10px] uppercase tracking-wider text-white/40">Penerima SK</div>
            </div>
            <div>
              <div className="text-xl font-bold sm:text-2xl">9.362</div>
              <div className="mt-0.5 text-[10px] uppercase tracking-wider text-white/40">Suara Dapil 5</div>
            </div>
            <div>
              <div className="text-xl font-bold sm:text-2xl">2019</div>
              <div className="mt-0.5 text-[10px] uppercase tracking-wider text-white/40">Bongsor</div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/capaian/cek-pip">
              <Button size="lg" className="w-full min-w-[180px] rounded-full bg-emerald-600 hover:bg-emerald-500 sm:w-auto">
                Cek PIP / KIP
              </Button>
            </Link>
            <Link href="/aspirasi">
              <Button
                size="lg"
                variant="outline"
                className="w-full min-w-[180px] rounded-full border-white/20 bg-transparent text-white hover:bg-white hover:text-zinc-900 sm:w-auto"
              >
                Lapor Aspirasi
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
