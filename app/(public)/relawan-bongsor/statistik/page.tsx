import { getBongsorAgregat } from "@/lib/agregator";
import { Container, PageHeader } from "@/components/layout/Container";

export default async function StatistikPage() {
  const data = await getBongsorAgregat();
  const byBulan = (data as { byBulan?: Record<string, number> }).byBulan || {};
  return (
    <Container className="py-16 lg:py-20">
      <PageHeader
        eyebrow="Relawan Bongsor"
        title="Statistik 2026"
        description={`Laporan pendampingan Januari–Agustus. ${data.total} giat tercatat.`}
      />
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="text-sm font-semibold text-zinc-900">Per kelurahan</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {Object.entries(data.byKelurahan).map(([k, v]) => (
              <li key={k} className="flex justify-between border-b border-stone-100 pb-3 last:border-0">
                <span className="text-stone-600">{k}</span>
                <span className="font-semibold tabular-nums">{v as number}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="text-sm font-semibold text-zinc-900">Per bulan</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {Object.entries(byBulan).map(([k, v]) => (
              <li key={k} className="flex justify-between border-b border-stone-100 pb-3 last:border-0">
                <span className="text-stone-600">{k}</span>
                <span className="font-semibold tabular-nums">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  );
}
