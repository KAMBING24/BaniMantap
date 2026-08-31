"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function CekPIPForm() {
  const [nama, setNama] = useState("");
  const [sekolah, setSekolah] = useState("");
  const [result, setResult] = useState<{ found: boolean; program?: string; skNomor?: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    const r = await fetch("/api/cek-pip", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nama, sekolah }),
    });
    setResult(await r.json());
    setLoading(false);
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6">
      <Input
        placeholder="Nama lengkap sesuai SK"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        required
        className="h-11 rounded-xl"
      />
      <Input
        placeholder="Asal sekolah (opsional)"
        value={sekolah}
        onChange={(e) => setSekolah(e.target.value)}
        className="h-11 rounded-xl"
      />
      <Button type="submit" disabled={loading} className="h-11 w-full rounded-xl">
        {loading ? "Mengecek…" : "Cek sekarang"}
      </Button>
      {result && (
        <div
          className={`rounded-xl px-4 py-3 text-sm ${
            result.found ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900"
          }`}
        >
          {result.found
            ? `Terdaftar — ${result.program ?? "PIP"} ${result.skNomor ?? ""}`
            : "Belum terdaftar. Kirim aspirasi jika merasa berhak."}
        </div>
      )}
    </form>
  );
}
