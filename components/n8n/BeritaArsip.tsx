"use client";

import { useMemo, useRef, useState } from "react";
import type { BeritaItem } from "@/lib/berita";
import { KartuKegiatan } from "@/components/n8n/Berita";

const FILTER: { key: string; label: string }[] = [
  { key: "all", label: "Semua kegiatan" },
  { key: "berita_media", label: "Liputan media" },
  { key: "reses", label: "Reses & aspirasi" },
  { key: "rutilahu", label: "Bedah rumah" },
  { key: "pip", label: "Pendidikan (PIP)" },
  { key: "medis", label: "Medis & ambulans" },
  { key: "disabilitas", label: "Disabilitas" },
  { key: "pelatihan", label: "Pelatihan kerja" },
  { key: "padat_karya", label: "Padat karya" },
  { key: "kedewanan", label: "Kedewanan / Badan Kehormatan" },
];

const MAX_AWAL = 9;
const isIg = (b: BeritaItem) => b.type === "reel" || !!b.shortcode;

export function filterBerita(items: BeritaItem[], f: string): BeritaItem[] {
  if (f === "all") return items;
  if (f === "berita_media") return items.filter((b) => !isIg(b)); // liputan media/situs resmi
  if (f === "reses") return items.filter((b) => b.kategori === "reses" || b.type === "reel");
  return items.filter((b) => b.kategori === f);
}

export function BeritaArsip({ items }: { items: BeritaItem[] }) {
  const [filter, setFilter] = useState("all");
  const [lengkap, setLengkap] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const jumlah = useMemo(() => Object.fromEntries(FILTER.map((f) => [f.key, filterBerita(items, f.key).length])), [items]);
  const tersaring = filterBerita(items, filter);
  const tampil = lengkap ? tersaring : tersaring.slice(0, MAX_AWAL);
  const sisa = tersaring.length - MAX_AWAL;

  return (
    <>
      <div className="berita-filter-row" role="tablist" aria-label="Filter kategori berita">
        {FILTER.filter((f) => f.key === "all" || jumlah[f.key] > 0).map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={filter === f.key}
            className={`berita-filter-btn${filter === f.key ? " active" : ""}`}
            onClick={() => {
              setFilter(f.key);
              setLengkap(false);
            }}
          >
            {f.label} ({jumlah[f.key]})
          </button>
        ))}
      </div>

      <div ref={gridRef} className="berita-grid">
        {tampil.length ? (
          tampil.map((item) => <KartuKegiatan key={item.id} item={item} />)
        ) : (
          <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: 40, border: "1px solid var(--border-color)", background: "var(--bg-surface)", borderRadius: 20 }}>
            <div style={{ fontSize: 15, color: "var(--text-muted)" }}>Belum ada kegiatan pada kategori ini.</div>
          </div>
        )}
      </div>

      {sisa > 0 && (
        <div style={{ textAlign: "center", marginTop: 36 }}>
          <button
            className={`btn-wrap-berita${lengkap ? " is-expanded" : ""}`}
            onClick={() => {
              setLengkap(!lengkap);
              if (lengkap) gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9" /></svg>
            <span>{lengkap ? `Tampilkan sebagian` : `Lihat semua (${sisa} kegiatan lagi)`}</span>
          </button>
        </div>
      )}
    </>
  );
}
