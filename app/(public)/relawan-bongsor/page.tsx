import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function BongsorPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <h1 className="text-3xl font-bold text-zinc-900">Relawan Bongsor</h1>
      <p className="mt-2 text-stone-600">Bojongloa Kaler Sosial Respon — sejak 2019 • Bank data by name by address • Basis dukungan H. Soni</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <Card><CardHeader><CardTitle>Bank Data</CardTitle></CardHeader><CardContent className="text-sm text-stone-600">Arsip lengkap by name by address — targeting tepat sasaran, validasi silang.</CardContent></Card>
        <Card><CardHeader><CardTitle>988 Giat 2026</CardTitle></CardHeader><CardContent className="text-sm text-stone-600">Jemput pasien, ambulan BANI, berita kehilangan, pengantaran jenazah.</CardContent></Card>
        <Card><CardHeader><CardTitle>Ambulan BANI</CardTitle></CardHeader><CardContent className="text-sm text-stone-600">Armada + MOSIWA 09 Suka Asih — siap 24 jam pendampingan kesehatan.</CardContent></Card>
      </div>
      <div className="mt-8 flex gap-4"><Link href="/relawan-bongsor/statistik"><Button>Lihat Statistik 2026</Button></Link><Link href="/relawan-bongsor/giat"><Button variant="outline">Giat Umum</Button></Link></div>
      <div className="mt-8 rounded-xl bg-emerald-50 p-6 text-sm text-emerald-900">
        <b>Audiensi 7 Jan 2025:</b> Kendala BPJS (sidik jari & Mobile JKN lansia), jam puskesmas, regulasi tidak ramah lansia — ditindaklanjuti koordinasi dinas.
      </div>
    </div>
  );
}
