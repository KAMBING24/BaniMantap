import fs from "fs";
import path from "path";

// Berita & dokumentasi (hasil pipeline Python `sync_berita_feeds.py`).
// Sementara dibaca dari content/berita_data.json; Fase 4 pindah ke database lewat API ingest.
export type BeritaItem = {
  id: string;
  type: "reel" | "article" | string;
  shortcode?: string;
  kategori: string;
  kategori_label: string;
  source?: string;
  source_badge?: string;
  judul: string;
  tanggal: string;
  lokasi?: string;
  ringkasan: string;
  narasi_lengkap?: string;
  thumbnail: string;
  image_large?: string;
  video_url?: string;
  media_url?: string;
  instagram_url?: string;
  stats?: string;
  likes?: number | string | null;
  comments?: number | string | null;
};

const BULAN: Record<string, number> = {
  januari: 0, februari: 1, maret: 2, april: 3, mei: 4, juni: 5,
  juli: 6, agustus: 7, september: 8, oktober: 9, november: 10, desember: 11,
};

/** "13 November 2026" -> Date */
export function parseTanggal(s: string): Date {
  const p = (s || "").trim().split(/\s+/);
  if (p.length >= 3 && p[1].toLowerCase() in BULAN) {
    return new Date(parseInt(p[2], 10) || 2026, BULAN[p[1].toLowerCase()], parseInt(p[0], 10) || 1);
  }
  const d = new Date(s);
  return isNaN(d.getTime()) ? new Date(0) : d;
}

/** Path aset web lama -> path publik Next.js */
export function normalisasiPath(p?: string): string | undefined {
  if (!p) return p;
  if (/^https?:\/\//.test(p)) return p;
  return "/" + p.replace(/^\/+/, "").replace(/^assets\/img\//, "img/");
}

export const isIgItem = (b: BeritaItem) => b.type === "reel" || !!b.shortcode;
export const hasVideo = (b: BeritaItem) => /\.(mp4|webm|mov)(\?|$)/i.test(b.video_url || "");

let cache: { mtime: number; data: BeritaItem[] } | null = null;

/** Berita tahun 2026 ke atas, terbaru dulu */
export function getBerita(): BeritaItem[] {
  const file = path.join(process.cwd(), "content", "berita_data.json");
  let mtime = 0;
  try {
    mtime = fs.statSync(file).mtimeMs;
  } catch {
    return [];
  }
  if (cache && cache.mtime === mtime) return cache.data;
  const raw = JSON.parse(fs.readFileSync(file, "utf8"));
  const list: BeritaItem[] = Array.isArray(raw) ? raw : Object.values(raw).find(Array.isArray) || [];
  const data = list
    .map((b) => ({
      ...b,
      thumbnail: normalisasiPath(b.thumbnail) || "/img/soni_formal.webp",
      image_large: normalisasiPath(b.image_large || b.thumbnail),
      video_url: normalisasiPath(b.video_url),
    }))
    .filter((b) => parseTanggal(b.tanggal).getFullYear() >= 2026)
    .sort((a, b) => parseTanggal(b.tanggal).getTime() - parseTanggal(a.tanggal).getTime());
  cache = { mtime, data };
  return data;
}
