import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function Hero({ total = 5141 }: { total?: number }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Baraya Soni Mantap • Dapil 5</div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 lg:text-5xl">
            Baraya Soni Mantap
            <span className="block text-emerald-700">Deket, Terbukti, Terpercaya</span>
          </h1>
          <p className="mt-4 text-lg text-stone-600">Wargi Bandung, cek PIP, KIP Kuliah, RUTILAHU & pendampingan kesehatan Relawan Bongsor langsung di sini. Bukan janji — ada bukti SK.</p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <Link href="/capaian/cek-pip">
              <Button size="lg" className="w-full sm:w-auto">Cek PIP / KIP Kamu</Button>
            </Link>
            <Link href="/aspirasi">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">Lapor Aspirasi</Button>
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4">
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-emerald-700">{total.toLocaleString("id-ID")}+</div>
              <div className="text-xs text-stone-500">Penerima Terverifikasi</div>
              <div className="text-[11px] text-stone-400">2024–2026 • by SK</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-zinc-900">9.362</div>
              <div className="text-xs text-stone-500">Suara Terbanyak</div>
              <div className="text-[11px] text-stone-400">Dapil 5 • 2024</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-zinc-900">Ribuan</div>
              <div className="text-xs text-stone-500">Terdampingi</div>
              <div className="text-[11px] text-stone-400">Bongsor sejak 2019</div>
            </Card>
          </div>
          <p className="mt-3 text-xs text-stone-400">* Ribuan warga terdampingi sejak 2019 berdasarkan bank data by name by address Bongsor (dalam validasi silang laporan 2026).</p>
        </div>
        <div className="relative">
          <div className="rounded-2xl bg-gradient-to-br from-emerald-700 to-teal-600 p-8 text-white">
            <div className="text-sm opacity-80">H. Soni Daniswara, S.E.</div>
            <div className="text-xs opacity-60">Ketua Badan Kehormatan • Anggota Komisi IV DPRD Kota Bandung</div>
            <div className="mt-6 text-lg font-medium">“Pesan kami bagi relawan Bongsor ini, tetaplah semangat dan berjuang, karena masalah sosial di Kota Bandung tidak bisa diselesaikan oleh hanya satu pihak.”</div>
            <div className="mt-4 text-xs opacity-70">— Audiensi Bongsor, 7 Jan 2025, Ruang Paripurna DPRD</div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <Card className="p-4">
              <div className="text-xs font-semibold text-stone-500">KOMISI IV</div>
              <div className="text-sm text-zinc-900">Pendidikan • Kesehatan • Kesos • Pemberdayaan Perempuan & Anak</div>
            </Card>
            <Card className="p-4">
              <div className="text-xs font-semibold text-stone-500">BADAN KEHORMATAN</div>
              <div className="text-sm text-zinc-900">Etika & Disiplin Anggota DPRD</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
