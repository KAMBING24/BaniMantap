"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function CekAspirasiPage() {
  const { id } = useParams() as { id: string };
  const [data, setData] = useState<{ trackingId: string; status: string; kategori: string } | null>(null);
  useEffect(() => { fetch(`/api/aspirasi?trackingId=${id}`).then((r) => r.json()).then(setData); }, [id]);
  if (!data) return <div className="p-12 text-sm">Memuat...</div>;
  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-2xl font-bold">Status Aspirasi {data.trackingId}</h1>
      <Card className="mt-6"><CardContent className="p-6"><div className="flex items-center gap-3"><Badge variant={data.status === "Selesai" ? "success" : "secondary"}>{data.status}</Badge><span className="text-sm">{data.kategori}</span></div></CardContent></Card>
    </div>
  );
}
