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
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
      <div>
        <label htmlFor="nama" className="text-sm font-medium text-slate-900">
          Nama lengkap sesuai SK
        </label>
        <Input
          id="nama"
          aria-describedby="nama-help"
          placeholder="Tanpa gelar, contoh: Siti Aminah"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          required
          className="mt-1 h-11 rounded-xl"
        />
        <p id="nama-help" className="mt-1 text-xs text-slate-500">
          Tanpa gelar, sesuai SK PIP. Pencarian tanpa NIK publik.
        </p>
      </div>
      <div>
        <label htmlFor="sekolah" className="text-sm font-medium text-slate-900">
          Asal sekolah (opsional)
        </label>
        <Input
          id="sekolah"
          placeholder="SD / SMP / SMA"
          value={sekolah}
          onChange={(e) => setSekolah(e.target.value)}
          className="mt-1 h-11 rounded-xl"
        />
      </div>
      <Button type="submit" disabled={loading} className="h-11 w-full rounded-xl cursor-pointer">
        {loading ? "Mengecek…" : "Cek sekarang"}
      </Button>
      {result && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl px-4 py-3 text-sm ${
            result.found ? "bg-emerald-50 text-emerald-800 border border-emerald-200" : "bg-amber-50 text-amber-900 border border-amber-200"
          }`}
        >
          {result.found ? (
            <div>
              <p className="font-semibold">Terdaftar — {result.program ?? "PIP"} {result.skNomor ?? ""}</p>
              <p className="mt-1 text-xs">Jika ada kesalahan, hubungi tim Bongsor atau kirim aspirasi.</p>
              <div className="mt-3 flex gap-2 text-xs">
                <a href="/aspirasi" className="font-medium text-emerald-700 underline cursor-pointer">
                  Kirim aspirasi
                </a>
                <span className="text-slate-400">·</span>
                <a href="/relawan-bongsor" className="font-medium text-emerald-700 underline cursor-pointer">
                  Butuh Bongsor
                </a>
              </div>
            </div>
          ) : (
            <div>
              <p>Belum terdaftar. Cek ejaan nama atau kirim aspirasi jika merasa berhak.</p>
              <a href="/aspirasi" className="mt-2 inline-block text-xs font-medium text-amber-800 underline cursor-pointer">
                Kirim aspirasi →
              </a>
            </div>
          )}
        </div>
      )}
    </form>
  );
}
