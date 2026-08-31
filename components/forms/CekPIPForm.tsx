"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function CekPIPForm() {
  const [nama, setNama] = useState("");
  const [sekolah, setSekolah] = useState("");
  const [result, setResult] = useState<{ found: boolean; program?: string; skNomor?: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const r = await fetch("/api/cek-pip", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nama, sekolah }) });
    const j = await r.json();
    setResult(j);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader><CardTitle>Cek PIP / KIP Kuliah</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <Input placeholder="Nama lengkap (sesuai SK)" value={nama} onChange={(e) => setNama(e.target.value)} required />
          <Input placeholder="Asal sekolah (opsional)" value={sekolah} onChange={(e) => setSekolah(e.target.value)} />
          <Button type="submit" disabled={loading} className="w-full">{loading ? "Mengecek..." : "Cek Sekarang"}</Button>
        </form>
        {result && (
          <div className={`mt-4 rounded-lg p-4 ${result.found ? "bg-green-50 text-green-800" : "bg-amber-50 text-amber-800"}`}>
            {result.found ? `✅ Terdaftar — ${result.program} ${result.skNomor || ""}` : "❌ Belum terdaftar. Hubungi tim atau kirim aspirasi."}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
