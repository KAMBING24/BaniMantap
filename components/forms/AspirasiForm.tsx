"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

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
  if (trackingId) return <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}><Card className="rounded-2xl"><CardContent className="p-6"><div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 p-6 text-center border border-emerald-200"><div className="text-2xl">✅</div><div className="font-bold text-emerald-800">Aspirasi terkirim!</div><div className="mt-2 font-mono text-sm bg-white px-3 py-2 rounded-full border inline-block">{trackingId}</div><div className="text-xs text-stone-500 mt-2">Simpan untuk cek di /aspirasi/cek/{trackingId}</div></div></CardContent></Card></motion.div>;
  return (
    <Card className="rounded-2xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50"><CardTitle>Kirim Aspirasi ke H. Soni</CardTitle><p className="text-xs text-stone-500">Masuk → Diproses → Diteruskan ke Dinas → Selesai</p></CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={submit} className="space-y-4">
          <Input placeholder="Nama" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} required className="h-11 rounded-xl" />
          <Input placeholder="Kontak WA/HP" value={form.kontak} onChange={(e) => setForm({ ...form, kontak: e.target.value })} required className="h-11 rounded-xl" />
          <select className="flex h-11 w-full rounded-xl border border-stone-200 px-3 bg-white" value={form.kategori} onChange={(e) => setForm({ ...form, kategori: e.target.value })}>
            <option>Kesehatan</option><option>Pendidikan</option><option>RUTILAHU</option><option>Umum</option>
          </select>
          <textarea className="w-full rounded-xl border border-stone-200 p-3 text-sm focus:ring-2 focus:ring-emerald-700 outline-none" rows={4} placeholder="Tulis aspirasi / keluhan / usulan" value={form.pesan} onChange={(e) => setForm({ ...form, pesan: e.target.value })} required />
          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}><Button type="submit" disabled={loading} className="w-full h-11 rounded-xl">{loading ? "Mengirim..." : "Kirim Aspirasi →"}</Button></motion.div>
        </form>
      </CardContent>
    </Card>
  );
}
