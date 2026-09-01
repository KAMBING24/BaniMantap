import { getAgregat } from "@/lib/agregator";
import { CapaianChart } from "@/components/charts/CapaianChart";
import { Container, PageHeader } from "@/components/layout/Container";
import { KelurahanFilter } from "@/components/sections/KelurahanFilter";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function CapaianPage() {
  const data = await getAgregat();
  const stats = (data as { stats?: { pip2025: number; pip2026: number; total: number } }).stats;
  const pip2025 = stats?.pip2025 ?? 2391;
  const pip2026 = stats?.pip2026 ?? 1312;
  return (
    <Container className="py-16 lg:py-20">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <PageHeader
          eyebrow="Capaian"
          title="Dewan 2024–2026"
          description={`${data.total.toLocaleString("id-ID")}+ penerima manfaat terverifikasi. Publik hanya lihat agregat — data pribadi dienkripsi.`}
        />
        <Link href="/capaian/cek-pip">
          <Button className="rounded-full cursor-pointer">Cek PIP kamu</Button>
        </Link>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="text-sm font-semibold text-slate-900">PIP 2025</div>
          <div className="mt-2 text-2xl font-bold tabular-nums">{pip2025.toLocaleString("id-ID")}</div>
          <p className="mt-1 text-xs text-slate-500">Tiga kecamatan Dapil 5 — terverifikasi SK</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="text-sm font-semibold text-slate-900">PIP 2026</div>
          <div className="mt-2 text-2xl font-bold tabular-nums">{pip2026.toLocaleString("id-ID")}</div>
          <p className="mt-1 text-xs text-slate-500">Berjalan — cek namamu</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="text-sm font-semibold text-slate-900">RUTILAHU</div>
          <div className="mt-2 text-2xl font-bold tabular-nums">977</div>
          <p className="mt-1 text-xs text-slate-500">Usulan reses & pokir</p>
        </div>
      </div>
      <div className="mt-8">
        <CapaianChart data={data as unknown as { byKecamatan: Record<string, number>; byGender: { L: number; P: number } }} />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-semibold text-slate-900">Per program</h2>
          <p className="text-xs text-slate-500">Cek via nama — bukan NIK publik</p>
          <ul className="mt-4 space-y-3 text-sm">
            {Object.entries(data.byProgram || {}).map(([k, v]) => (
              <li key={k} className="flex justify-between border-b border-slate-100 pb-3 last:border-0">
                <span className="text-slate-600">{k}</span>
                <span className="font-semibold tabular-nums">{v as number}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-semibold text-slate-900">Per kelurahan</h2>
          <p className="text-xs text-slate-500">Ketik untuk cari kelurahanmu — bukan dump penuh</p>
          <KelurahanFilter data={data.byKelurahan} />
        </div>
      </div>
    </Container>
  );
}
