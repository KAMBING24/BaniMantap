import { Container, PageHeader } from "@/components/layout/Container";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function CekAspirasiPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let data: { trackingId: string; status: string; kategori: string; createdAt: string } = {
    trackingId: id,
    status: "Masuk",
    kategori: "Umum",
    createdAt: new Date().toISOString(),
  };
  try {
    const base = process.env.NEXT_PUBLIC_BASE_URL || "";
    const url = base ? `${base}/api/aspirasi?trackingId=${id}` : `/api/aspirasi?trackingId=${id}`;
    // In server component, fetch needs absolute url when base missing, fallback to id display
    if (base) {
      const r = await fetch(url, { cache: "no-store" });
      if (r.ok) data = await r.json();
    }
  } catch {}

  const steps = ["Masuk", "Diproses", "Diteruskan", "Selesai"] as const;
  const idx = steps.indexOf(data.status as typeof steps[number]);

  return (
    <Container className="max-w-2xl py-16 lg:py-20">
      <PageHeader eyebrow="Aspirasi" title={`Tracking ${data.trackingId}`} description={`Status: ${data.status} · ${data.kategori}`} />
      <ol className="mt-8 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {steps.map((s, i) => {
          const done = i <= idx && idx !== -1;
          const current = i === idx;
          return (
            <li key={s} className={`flex items-center gap-4 p-5 ${done ? "bg-emerald-50/50" : ""}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${done ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-500"}`}>
                {i + 1}
              </span>
              <div className="flex-1">
                <div className={`text-sm font-semibold ${done ? "text-emerald-900" : "text-slate-500"}`}>{s}</div>
                {current && <div className="text-xs text-emerald-700">Saat ini di tahap ini</div>}
              </div>
              {done && <span className="text-emerald-600">?</span>}
            </li>
          );
        })}
      </ol>
      <div className="mt-8 flex gap-3">
        <Link href="/aspirasi"><Button variant="outline" className="rounded-full cursor-pointer">Kirim lagi</Button></Link>
        <Link href="/"><Button className="rounded-full cursor-pointer">Kembali beranda</Button></Link>
      </div>
      <p className="mt-4 text-xs text-slate-500">Dibuat: {new Date(data.createdAt).toLocaleString("id-ID")}</p>
    </Container>
  );
}
