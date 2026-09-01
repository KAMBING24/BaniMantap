"use client";
import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function AspirasiForm() {
  const [form, setForm] = useState({ nama: "", kontak: "", kategori: "Kesehatan", pesan: "" });
  const [trackingId, setTrackingId] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const r = await fetch("/api/aspirasi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const j = await r.json();
    setTrackingId(j.trackingId);
    setLoading(false);
  }

  if (trackingId) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <p className="font-semibold text-emerald-900">Aspirasi terkirim</p>
        <p className="mt-3 font-mono text-sm text-emerald-800">{trackingId}</p>
        <Link href={`/aspirasi/cek/${trackingId}`} className="mt-4 inline-block text-sm font-medium text-emerald-700 underline">
          Cek status
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
      <div>
        <label htmlFor="nama" className="text-sm font-medium text-slate-900">
          Nama
        </label>
        <Input
          id="nama"
          placeholder="Nama lengkap"
          value={form.nama}
          onChange={(e) => setForm({ ...form, nama: e.target.value })}
          required
          className="mt-1 h-11 rounded-xl"
        />
      </div>
      <div>
        <label htmlFor="kontak" className="text-sm font-medium text-slate-900">
          Nomor WA / HP
        </label>
        <Input
          id="kontak"
          placeholder="08xxxxxxxxxx"
          value={form.kontak}
          onChange={(e) => setForm({ ...form, kontak: e.target.value })}
          required
          className="mt-1 h-11 rounded-xl"
        />
        <p className="mt-1 text-xs text-slate-500">Nomor dienkripsi, hanya tim yang lihat.</p>
      </div>
      <div>
        <label htmlFor="kategori" className="text-sm font-medium text-slate-900">
          Kategori
        </label>
        <select
          id="kategori"
          className="mt-1 flex h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
          value={form.kategori}
          onChange={(e) => setForm({ ...form, kategori: e.target.value })}
        >
          <option>Kesehatan</option>
          <option>Pendidikan</option>
          <option>RUTILAHU</option>
          <option>Umum</option>
        </select>
      </div>
      <div>
        <label htmlFor="pesan" className="text-sm font-medium text-slate-900">
          Pesan aspirasi
        </label>
        <textarea
          id="pesan"
          className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
          rows={4}
          placeholder="Tulis kronologi & harapanmu (minimal 10 karakter)"
          value={form.pesan}
          onChange={(e) => setForm({ ...form, pesan: e.target.value })}
          required
        />
      </div>
      <Button type="submit" disabled={loading} className="h-11 w-full rounded-xl cursor-pointer">
        {loading ? "Mengirim…" : "Kirim"}
      </Button>
    </form>
  );
}
