import { HeroLando } from "@/components/sections/HeroLando";
import { StatCard } from "@/components/sections/StatCard";
import { getAgregat } from "@/lib/agregator";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function HomePage() {
  const agregat = await getAgregat();
  return (
    <>
      <HeroLando total={agregat.total} />
      <section className="mx-auto max-w-7xl px-6 lg:px-8 py-10">
        <div className="grid gap-6 md:grid-cols-3">
          <StatCard label="PIP 2025" value="2.391" sublabel="1238 L • 1153 P • 3 kecamatan" />
          <StatCard label="Pelatihan & Ekraf" value="400+" sublabel="Kuliner Hias Kue • Grand Pasundan" />
          <StatCard label="RUTILAHU" value="977" sublabel="Bojongloa Kaler • by name by address" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            { title: "Capaian Dewan 2024–2026", desc: "Dashboard interaktif per program, dinas, tahun, kecamatan. Data SK terverifikasi, agregat by Kelurahan.", href: "/capaian", cta: "Lihat Dashboard", color: "from-emerald-500 to-teal-600" },
            { title: "Relawan Bongsor", desc: "Bojongloa Kaler Sosial Respon sejak 2019. Bank data by name by address. 988 giat 2026.", href: "/relawan-bongsor", cta: "Kunjungi Bongsor", color: "from-amber-500 to-orange-500" },
            { title: "Aspirasi Warga", desc: "Kesehatan/BPJS, Pendidikan, Rutilahu. Tracking ID, diproses tim, diteruskan ke Dinas.", href: "/aspirasi", cta: "Kirim Aspirasi", color: "from-violet-500 to-purple-600" },
          ].map((c) => (
            <Card key={c.title} className="group relative overflow-hidden rounded-2xl transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className={`absolute h-1 w-full bg-gradient-to-r ${c.color}`} />
              <CardHeader><CardTitle>{c.title}</CardTitle></CardHeader>
              <CardContent className="text-sm leading-relaxed text-stone-600">{c.desc}</CardContent>
              <div className="px-6 pb-6"><Link href={c.href}><Button variant="outline" className="rounded-full group-hover:bg-zinc-900 group-hover:text-white transition-colors">{c.cta} →</Button></Link></div>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
