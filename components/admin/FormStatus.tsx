"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { STATUS_ASPIRASI } from "@/lib/aspirasi-opsi";

export function FormStatus({ id, status, catatan, bolehUbah }: { id: string; status: string; catatan: string; bolehUbah: boolean }) {
  const router = useRouter();
  const [simpan, setSimpan] = useState(false);
  const [pesan, setPesan] = useState("");

  if (!bolehUbah) return <p className="text-sm text-stone-500">Peran Anda hanya bisa melihat (tidak bisa mengubah status).</p>;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSimpan(true);
    setPesan("");
    const r = await fetch(`/api/admin/aspirasi/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: fd.get("status"), catatanAdmin: fd.get("catatanAdmin") }),
    });
    const j = await r.json().catch(() => ({}));
    setSimpan(false);
    if (!r.ok) return setPesan(j.error || "Gagal menyimpan");
    setPesan("Tersimpan.");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div>
        <label htmlFor="status" className="text-sm font-medium">Status</label>
        <select id="status" name="status" defaultValue={status} className="mt-1 min-h-11 w-full rounded-lg border px-3">
          {STATUS_ASPIRASI.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="catatanAdmin" className="text-sm font-medium">Catatan tim (tidak terlihat warga)</label>
        <textarea id="catatanAdmin" name="catatanAdmin" defaultValue={catatan} maxLength={2000} rows={4} className="mt-1 w-full rounded-lg border px-3 py-2" />
      </div>
      <button disabled={simpan} className="min-h-11 w-full rounded-lg bg-emerald-600 px-4 font-semibold sm:w-auto text-white disabled:opacity-60">{simpan ? "Menyimpan..." : "Simpan perubahan"}</button>
      {pesan && <p role="status" className="text-sm">{pesan}</p>}
    </form>
  );
}
