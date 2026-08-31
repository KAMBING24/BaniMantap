import { HeroLando } from "@/components/sections/HeroLando";
import { getAgregat } from "@/lib/agregator";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

const pillars = [
  {
    href: "/capaian",
    kicker: "01",
    title: "Capaian Dewan",
    desc: "PIP, KIP, RUTILAHU, pelatihan — 5.141+ penerima terverifikasi by SK, bukan janji.",
  },
  {
    href: "/relawan-bongsor",
    kicker: "02",
    title: "Relawan Bongsor",
    desc: "Pendampingan kesehatan sejak 2019. Bank data by name by address. Ambulan BANI.",
  },
  {
    href: "/aspirasi",
    kicker: "03",
    title: "Aspirasi Warga",
    desc: "Lapor masalah, dapat tracking ID. Diproses tim, diteruskan ke dinas.",
  },
];

export default async function HomePage() {
  const agregat = await getAgregat();
  return (
    <>
      <HeroLando total={agregat.total} />
      <section className="border-t border-stone-200 bg-white">
        <Container className="py-16 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Tiga jalan warga</p>
          <h2 className="mt-2 max-w-xl text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Cek bantuan, lihat kerja relawan, kirim aspirasi.
          </h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:grid-cols-3">
            {pillars.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group bg-white p-7 transition-colors hover:bg-stone-50"
              >
                <div className="text-xs font-semibold text-emerald-700">{p.kicker}</div>
                <h3 className="mt-3 text-lg font-semibold text-zinc-900 group-hover:text-emerald-800">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{p.desc}</p>
                <span className="mt-5 inline-block text-sm font-medium text-emerald-700">Lihat →</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
