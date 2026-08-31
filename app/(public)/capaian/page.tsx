import { getAgregat } from "@/lib/agregator";
import { CapaianChart } from "@/components/charts/CapaianChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function CapaianPage() {
  const data = await getAgregat();
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <h1 className="text-3xl font-bold text-zinc-900">Capaian Dewan 2024–2026</h1>
      <p className="mt-2 text-stone-600">Dashboard terverifikasi: {data.total}+ penerima manfaat. Data agregat — PII terenkripsi.</p>
      <div className="mt-6"><Link href="/capaian/cek-pip"><Button>CEK PIP Kamu Sekarang</Button></Link></div>
      <div className="mt-8"><CapaianChart data={data} /></div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card><CardHeader><CardTitle>By Program</CardTitle></CardHeader><CardContent className="text-sm">{Object.entries(data.byProgram || {}).map(([k, v]) => <div key={k} className="flex justify-between"><span>{k}</span><b>{v as number}</b></div>)}</CardContent></Card>
        <Card><CardHeader><CardTitle>By Kecamatan</CardTitle></CardHeader><CardContent className="text-sm">{Object.entries(data.byKecamatan).map(([k, v]) => <div key={k} className="flex justify-between"><span>{k}</span><b>{v as number}</b></div>)}</CardContent></Card>
      </div>
    </div>
  );
}
