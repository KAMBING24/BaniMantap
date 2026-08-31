"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

export function CekPIPForm() {
  const [nama, setNama] = useState("");
  const [sekolah, setSekolah] = useState("");
  const [result, setResult] = useState<{ found: boolean; program?: string; skNomor?: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    const r = await fetch("/api/cek-pip", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nama, sekolah }) });
    const j = await r.json();
    setResult(j);
    setLoading(false);
  }

  return (
    <Card className="overflow-hidden rounded-2xl">
      <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50"><CardTitle>Cek PIP / KIP Kuliah</CardTitle><p className="text-xs text-stone-500">Hash aman — tidak expose NIK orang lain • Rate limit 5x/menit</p></CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={submit} className="space-y-4">
          <motion.div whileFocus={{ scale: 1.01 }}><Input placeholder="Nama lengkap (sesuai SK) — contoh: Andini Putri Hidayah" value={nama} onChange={(e) => setNama(e.target.value)} required className="h-11 rounded-xl" /></motion.div>
          <Input placeholder="Asal sekolah (opsional) — SMKS PROFITA BANDUNG" value={sekolah} onChange={(e) => setSekolah(e.target.value)} className="h-11 rounded-xl" />
          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}><Button type="submit" disabled={loading} className="w-full h-11 rounded-xl text-base">{loading ? "Mengecek..." : "Cek Sekarang →"}</Button></motion.div>
        </form>
        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className={`mt-4 rounded-2xl p-4 text-sm ${result.found ? "bg-emerald-50 text-emerald-800 border border-emerald-200" : "bg-amber-50 text-amber-800 border border-amber-200"}`}>
              {result.found ? `✅ Terdaftar — ${result.program} ${result.skNomor || ""}` : "❌ Belum terdaftar. Hubungi tim atau kirim aspirasi."}
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
