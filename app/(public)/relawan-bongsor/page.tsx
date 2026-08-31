import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container, PageHeader } from "@/components/layout/Container";

const cards = [
  { title: "Bank data", desc: "Arsip by name by address — targeting tepat, validasi silang." },
  { title: "988 giat 2026", desc: "Jemput pasien, ambulan BANI, berita kehilangan, pengantaran jenazah." },
  { title: "Ambulan BANI", desc: "Armada + MOSIWA 09 Suka Asih — pendampingan kesehatan." },
];

export default function BongsorPage() {
  return (
    <Container className="py-16 lg:py-20">
      <PageHeader
        eyebrow="Relawan Bongsor"
        title="Bojongloa Kaler Sosial Respon"
        description="Sejak 2019. Bank data by name by address. Basis dukungan H. Soni di lapangan."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.title} className="rounded-2xl border border-stone-200 bg-white p-6">
            <h2 className="font-semibold text-zinc-900">{c.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{c.desc}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/relawan-bongsor/statistik">
          <Button className="rounded-full">Statistik 2026</Button>
        </Link>
        <Link href="/relawan-bongsor/giat">
          <Button variant="outline" className="rounded-full">
            Giat umum
          </Button>
        </Link>
      </div>
      <blockquote className="mt-12 border-l-2 border-emerald-600 pl-5 text-sm leading-relaxed text-stone-600">
        <span className="font-medium text-zinc-900">Audiensi 7 Jan 2025.</span> Kendala BPJS, Mobile JKN lansia, jam puskesmas — ditindaklanjuti ke dinas.
      </blockquote>
    </Container>
  );
}
