"use client";
import { useState } from "react";

export function KelurahanFilter({ data }: { data: Record<string, number> }) {
  const [q, setQ] = useState("");
  const entries = Object.entries(data).filter(([k]) => k.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <input
        placeholder="Cari kelurahan (misal: Babakan Asih)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
      />
      <ul className="mt-4 space-y-3 text-sm max-h-64 overflow-auto">
        {entries.slice(0, 20).map(([k, v]) => (
          <li key={k} className="flex justify-between border-b border-slate-100 pb-3 last:border-0">
            <span className="text-slate-600">{k}</span>
            <span className="font-semibold tabular-nums">{v}</span>
          </li>
        ))}
        {entries.length === 0 && <li className="text-slate-400">Tidak ditemukan</li>}
      </ul>
      <p className="mt-3 text-xs text-slate-500">Menampilkan {entries.length} kelurahan. Publik hanya lihat agregat — detail dienkripsi.</p>
    </div>
  );
}
