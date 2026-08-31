"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";

function Counter({ value }: { value: number }) {
  return <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>{value.toLocaleString("id-ID")}+</motion.span>;
}

export function Hero({ total = 5141 }: { total?: number }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient" />
      <div className="absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-emerald-600/10 blur-[80px]" />
      <div className="absolute -bottom-24 left-0 h-[360px] w-[360px] rounded-full bg-amber-500/10 blur-[80px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div variants={fadeUp} className="space-y-6">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-600" /> Baraya Soni Mantap • Dapil 5 Live
            </motion.div>

            <div>
              <motion.h1 variants={fadeUp} className="text-4xl font-bold tracking-tight text-zinc-900 lg:text-6xl">
                Baraya Soni
                <span className="block bg-gradient-to-r from-emerald-700 via-teal-600 to-emerald-800 bg-clip-text text-transparent">Mantap</span>
                <span className="block text-2xl font-medium text-stone-600 lg:text-3xl">Deket, Terbukti, Terpercaya</span>
              </motion.h1>
              <motion.p variants={fadeUp} className="mt-4 max-w-xl text-lg leading-relaxed text-stone-600">
                Wargi Bandung, cek <b className="text-zinc-900">PIP, KIP Kuliah, RUTILAHU</b> & pendampingan <b className="text-zinc-900">Relawan Bongsor</b> langsung di sini. Bukan janji — ada bukti SK, by name by address.
              </motion.p>
            </div>

            <motion.div variants={fadeUp} className="flex flex-col gap-3 sm:flex-row">
              <Link href="/capaian/cek-pip">
                <Button size="lg" className="w-full rounded-full px-8 shadow-lg shadow-emerald-700/20 sm:w-auto">
                  Cek PIP / KIP Kamu →
                </Button>
              </Link>
              <Link href="/aspirasi">
                <Button variant="outline" size="lg" className="w-full rounded-full sm:w-auto">
                  Lapor Aspirasi
                </Button>
              </Link>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-3 gap-4 pt-2">
              {[
                { value: total, label: "Penerima Terverifikasi", sub: "2024–2026 • by SK" },
                { value: 9362, label: "Suara Terbanyak", sub: "Dapil 5 • 2024" },
                { value: null, label: "Terdampingi", sub: "Bongsor sejak 2019", display: "Ribuan" },
              ].map((s, i) => (
                <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }} className="group relative overflow-hidden rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition-all hover:shadow-md">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/0 via-transparent to-amber-50/0 opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative text-2xl font-bold tracking-tight text-emerald-700">{s.display ?? <Counter value={s.value!} />}</div>
                  <div className="relative text-xs font-medium text-zinc-900">{s.label}</div>
                  <div className="relative text-[11px] text-stone-400">{s.sub}</div>
                </motion.div>
              ))}
            </motion.div>
            <p className="text-xs text-stone-400">* Ribuan warga terdampingi sejak 2019 — bank data by name by address, validasi silang laporan 2026.</p>
          </motion.div>

          <motion.div variants={fadeUp} className="relative">
            <motion.div initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-emerald-700 via-teal-600 to-emerald-800 p-[1px] shadow-2xl">
              <div className="rounded-[27px] bg-gradient-to-br from-emerald-700 to-teal-600 p-8 text-white">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-lg font-bold backdrop-blur">HS</div>
                  <div>
                    <div className="text-sm font-semibold">H. Soni Daniswara, S.E.</div>
                    <div className="text-xs opacity-70">Ketua Badan Kehormatan • Komisi IV DPRD Kota Bandung</div>
                    <div className="mt-1 inline-flex rounded-full bg-white/15 px-2 py-0.5 text-[11px]">Fraksi PKB • Dapil 5</div>
                  </div>
                </div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-6 text-[17px] font-medium leading-relaxed">
                  “Pesan kami bagi relawan Bongsor ini, tetaplah semangat dan berjuang, karena masalah sosial di Kota Bandung tidak bisa diselesaikan oleh hanya satu pihak.”
                </motion.div>
                <div className="mt-4 text-xs opacity-60">— Audiensi Bongsor, 7 Jan 2025, Ruang Paripurna DPRD (hadir Dr. Dery Jamaludin Basari)</div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-4 grid grid-cols-2 gap-4">
              <Card className="group rounded-2xl p-4 transition-all hover:-translate-y-1 hover:shadow-md">
                <div className="text-[11px] font-semibold tracking-wide text-emerald-700">KOMISI IV</div>
                <div className="text-sm font-medium leading-snug text-zinc-900">Pendidikan • Kesehatan • Kesos • Pemberdayaan Perempuan & Anak</div>
              </Card>
              <Card className="group rounded-2xl p-4 transition-all hover:-translate-y-1 hover:shadow-md">
                <div className="text-[11px] font-semibold tracking-wide text-amber-600">BADAN KEHORMATAN</div>
                <div className="text-sm font-medium leading-snug text-zinc-900">Etika & Disiplin Anggota DPRD — menjaga marwah dewan</div>
              </Card>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
