"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Container, PageHeader } from "@/components/layout/Container";

export default function CekAspirasiPage() {
  const { id } = useParams() as { id: string };
  const [data, setData] = useState<{ trackingId: string; status: string; kategori: string } | null>(null);
  useEffect(() => {
    fetch(`/api/aspirasi?trackingId=${id}`)
      .then((r) => r.json())
      .then(setData);
  }, [id]);

  return (
    <Container className="max-w-2xl py-16 lg:py-20">
      <PageHeader eyebrow="Aspirasi" title="Status laporan" />
      <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6">
        {!data ? (
          <p className="text-sm text-stone-500">Memuat…</p>
        ) : (
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="font-mono text-sm text-stone-500">{data.trackingId}</div>
              <div className="mt-1 text-sm text-stone-600">{data.kategori}</div>
            </div>
            <Badge variant={data.status === "Selesai" ? "success" : "secondary"}>{data.status}</Badge>
          </div>
        )}
      </div>
    </Container>
  );
}
