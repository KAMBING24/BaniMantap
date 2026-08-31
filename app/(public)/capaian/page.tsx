import { getAgregat } from "@/lib/agregator";
import { CapaianChart } from "@/components/charts/CapaianChart";
import { Container, PageHeader } from "@/components/layout/Container";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function CapaianPage() {
  const data = await getAgregat();
  return (
    <Container className="py-16 lg:py-20">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <PageHeader
          eyebrow="Capaian"
          title="Dewan 2024–2026"
          description={`${data.total.toLocaleString("id-ID")}+ penerima manfaat terverifikasi. Publik hanya lihat agregat — data pribadi dienkripsi.`}
        />
        <Link href="/capaian/cek-pip">
          <Button className="rounded-full">Cek PIP kamu</Button>
        </Link>
      </div>
      <div className="mt-12">
        <CapaianChart data={data} />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="text-sm font-semibold text-zinc-900">Per program</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {Object.entries(data.byProgram || {}).map(([k, v]) => (
              <li key={k} className="flex justify-between border-b border-stone-100 pb-3 last:border-0">
                <span className="text-stone-600">{k}</span>
                <span className="font-semibold tabular-nums">{v as number}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="text-sm font-semibold text-zinc-900">Per kecamatan</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {Object.entries(data.byKecamatan).map(([k, v]) => (
              <li key={k} className="flex justify-between border-b border-stone-100 pb-3 last:border-0">
                <span className="text-stone-600">{k}</span>
                <span className="font-semibold tabular-nums">{v as number}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  );
}
