import { Hero } from "@/components/sections/Hero";
import { StatCard } from "@/components/sections/StatCard";
import { getAgregat } from "@/lib/agregator";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function HomePage() {
  const agregat = await getAgregat();
  return (
    <>
      <Hero total={agregat.total} />
      <section className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard label="PIP 2025" value="2.391" sublabel="1238 L • 1153 P • 3 kecamatan" />
          <StatCard label="Pelatihan & Ekraf" value="400+" sublabel="Kuliner Hias Kue • Hotel Grand Pasundan" />
          <StatCard label="RUTILAHU" value="977" sublabel="Bojongloa Kaler • By name by address" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <CardHeader><CardTitle>Capaian Dewan 2024–2026</CardTitle></CardHeader>
            <CardContent className="text-sm text-stone-600">Dashboard interaktif per program, dinas, tahun, kecamatan. Data terverifikasi SK, agregat by Kelurahan.</CardContent>
            <div className="px-6 pb-6"><Link href="/capaian"><Button variant="outline">Lihat Dashboard</Button></Link></div>
          </Card>
          <Card>
            <CardHeader><CardTitle>Relawan Bongsor</CardTitle></CardHeader>
            <CardContent className="text-sm text-stone-600">Bojongloa Kaler Sosial Respon sejak 2019. Bank data by name by address. 988 giat umum 2026, ambulan BANI.</CardContent>
            <div className="px-6 pb-6"><Link href="/relawan-bongsor"><Button variant="outline">Kunjungi Bongsor</Button></Link></div>
          </Card>
          <Card>
            <CardHeader><CardTitle>Aspirasi Warga</CardTitle></CardHeader>
            <CardContent className="text-sm text-stone-600">Kesehatan/BPJS, Pendidikan, Rutilahu. Dapat tracking ID, diproses tim, diteruskan ke Dinas.</CardContent>
            <div className="px-6 pb-6"><Link href="/aspirasi"><Button variant="secondary">Kirim Aspirasi</Button></Link></div>
          </Card>
        </div>
      </section>
    </>
  );
}
