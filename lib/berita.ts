import fs from "fs";
import path from "path";
import { prisma } from "@/lib/prisma";

// Berita & dokumentasi. Sumber utama: tabel Berita (diisi pipeline Python lewat /api/ingest/berita).
// Cadangan bila tabel masih kosong / database gangguan: content/berita_data.json.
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

/** "13 November 2026" -> Date (waktu lokal) */
export function parseTanggal(s: string): Date {
  const p = (s || "").trim().split(/\s+/);
  if (p.length >= 3 && p[1].toLowerCase() in BULAN) {
    return new Date(parseInt(p[2], 10) || 2026, BULAN[p[1].toLowerCase()], parseInt(p[0], 10) || 1);
  }
  const d = new Date(s);
  return isNaN(d.getTime()) ? new Date(0) : d;
}

/**
 * Path file dari pipeline Python -> URL publik.
 * Semua file lokal disajikan rute /media (folder MEDIA_DIR), dengan path relatif yang sama:
 *   "media/DfX/0.mp4"        -> "/media/DfX/0.mp4"
 *   "assets/img/news/a.jpg"  -> "/media/assets/img/news/a.jpg"
 */
export function normalisasiPath(p?: string): string | undefined {
  if (!p) return p;
  if (/^https?:\/\//.test(p)) return p;
  const rel = p.replace(/^\/+/, "");
  if (rel.startsWith("img/")) return "/" + rel; // aset desain di public/img
  return "/media/" + rel.replace(/^media\//, "");
}

/** Path lokal (relatif MEDIA_DIR) yang dirujuk item berita — dipakai pipeline untuk unggah media. */
export function pathLokal(p?: string): string | null {
  if (!p || /^https?:\/\//.test(p)) return null;
  return p.replace(/^\/+/, "").replace(/^media\//, "");
}

export const isIgItem = (b: BeritaItem) => b.type === "reel" || !!b.shortcode;
export const hasVideo = (b: BeritaItem) => /\.(mp4|webm|mov)(\?|$)/i.test(b.video_url || "");

function rapikan(list: BeritaItem[]): BeritaItem[] {
  return list
    .map((b) => ({
      ...b,
      thumbnail: normalisasiPath(b.thumbnail) || "/img/soni_formal.webp",
      image_large: normalisasiPath(b.image_large || b.thumbnail),
      video_url: normalisasiPath(b.video_url),
    }))
    .filter((b) => parseTanggal(b.tanggal).getFullYear() >= 2026)
    .sort((a, b) => parseTanggal(b.tanggal).getTime() - parseTanggal(a.tanggal).getTime());
}

function dariFile(): BeritaItem[] {
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(process.cwd(), "content", "berita_data.json"), "utf8"));
    return Array.isArray(raw) ? raw : (Object.values(raw).find(Array.isArray) as BeritaItem[]) || [];
  } catch {
    return [];
  }
}

let cache: { at: number; data: BeritaItem[] } | null = null;
const CACHE_MS = 60_000;

/** Untuk halaman publik: berita 2026+, terbaru dulu, tanpa yang disembunyikan admin. */
export async function getBerita(): Promise<BeritaItem[]> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.data;
  let list: BeritaItem[];
  try {
    const rows = await prisma.berita.findMany({ where: { disembunyikan: false }, select: { data: true } });
    const total = rows.length ? rows.length : await prisma.berita.count();
    list = total ? rows.map((r) => r.data as unknown as BeritaItem) : dariFile();
  } catch (err) {
    console.error("[berita] database gagal, pakai file cadangan:", err);
    list = dariFile();
  }
  const data = rapikan(list);
  cache = { at: Date.now(), data };
  return data;
}

/** Dipanggil setelah ingest / ubah admin agar halaman langsung memakai data baru. */
export function hapusCacheBerita() {
  cache = null;
}
