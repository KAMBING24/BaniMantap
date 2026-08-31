"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AspirasiForm() {
  const [form, setForm] = useState({ nama: "", kontak: "", kategori: "Kesehatan", pesan: "" });
  const [trackingId, setTrackingId] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const r = await fetch("/api/aspirasi", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const j = await r.json();
    setTrackingId(j.trackingId);
    setLoading(false);
  }
  if (trackingId) return <Card><CardContent className="p-6"><div className="rounded-lg bg-emerald-50 p-4 text-emerald-800">✅ Aspirasi terkirim! Tracking ID: <b>{trackingId}</b> — simpan untuk cek status di /aspirasi/cek/{trackingId}</div></CardContent></Card>;
  return (
    <Card>
      <CardHeader><CardTitle>Kirim Aspirasi ke H. Soni</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <Input placeholder="Nama" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} required />
          <Input placeholder="Kontak WA/HP" value={form.kontak} onChange={(e) => setForm({ ...form, kontak: e.target.value })} required />
          <select className="flex h-10 w-full rounded-lg border border-stone-200 px-3" value={form.kategori} onChange={(e) => setForm({ ...form, kategori: e.target.value })}>
            <option>Kesehatan</option><option>Pendidikan</option><option>RUTILAHU</option><option>Umum</option>
          </select>
          <textarea className="w-full rounded-lg border border-stone-200 p-3 text-sm" rows={4} placeholder="Tulis aspirasi / keluhan / usulan" value={form.pesan} onChange={(e) => setForm({ ...form, pesan: e.target.value })} required />
          <Button type="submit" disabled={loading} className="w-full">{loading ? "Mengirim..." : "Kirim Aspirasi"}</Button>
        </form>
      </CardContent>
    </Card>
  );
}
