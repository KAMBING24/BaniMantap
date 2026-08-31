import { getBongsorAgregat } from "@/lib/agregator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
export default async function StatistikPage() {
  const data = await getBongsorAgregat();
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <h1 className="text-2xl font-bold text-zinc-900">Statistik Relawan Bongsor 2026</h1>
      <p className="text-sm text-stone-600">Live dari laporan pendampingan Jan–Agustus 2026 • {data.total} giat</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card><CardHeader><CardTitle>By Kelurahan</CardTitle></CardHeader><CardContent>{Object.entries(data.byKelurahan).map(([k,v]) => <div key={k} className="flex justify-between text-sm"><span>{k}</span><b>{v as number}</b></div>)}</CardContent></Card>
        <Card><CardHeader><CardTitle>By Bulan</CardTitle></CardHeader><CardContent>{Object.entries((data as unknown as { byBulan: Record<string,number> }).byBulan || {}).map(([k,v]) => <div key={k} className="flex justify-between text-sm"><span>{k}</span><b>{v}</b></div>)}</CardContent></Card>
      </div>
    </div>
  );
}
