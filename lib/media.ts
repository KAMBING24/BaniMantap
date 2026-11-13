import crypto from "crypto";
import fs from "fs";
import path from "path";
import type { NextRequest } from "next/server";

/**
 * Folder media (video/sampul IG, kartu berita) yang dikirim pipeline Python.
 * Di luar public/ karena Next.js tidak menyajikan file public/ yang ditambahkan setelah build.
 * VPS: arahkan MEDIA_DIR ke volume tetap (mis. /data/media).
 */
export const MEDIA_DIR = path.resolve(process.env.MEDIA_DIR || path.join(process.cwd(), "storage", "media"));

export const EKSTENSI: Record<string, { mime: string; maks: number }> = {
  jpg: { mime: "image/jpeg", maks: 15 * 1024 * 1024 },
  jpeg: { mime: "image/jpeg", maks: 15 * 1024 * 1024 },
  png: { mime: "image/png", maks: 15 * 1024 * 1024 },
  webp: { mime: "image/webp", maks: 15 * 1024 * 1024 },
  mp4: { mime: "video/mp4", maks: 200 * 1024 * 1024 },
};

/** Path relatif aman -> path absolut di dalam MEDIA_DIR, atau null bila tidak sah. */
export function pathMediaAman(rel: string): string | null {
  const bagian = rel.split("/");
  if (!rel || rel.length > 200 || bagian.length > 6) return null;
  if (bagian.some((b) => !/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(b) || b.includes(".."))) return null;
  const ext = (bagian[bagian.length - 1].split(".").pop() || "").toLowerCase();
  if (!EKSTENSI[ext]) return null;
  const abs = path.resolve(MEDIA_DIR, ...bagian);
  return abs.startsWith(MEDIA_DIR + path.sep) ? abs : null;
}

/** Jenis file dari ISI (bukan nama). Gambar IG kadang WebP walau bernama .jpg. */
export function jenisIsi(sig: Buffer): "image/jpeg" | "image/png" | "image/webp" | "video/mp4" | null {
  if (sig[0] === 0xff && sig[1] === 0xd8) return "image/jpeg";
  if (sig.subarray(0, 4).toString("hex") === "89504e47") return "image/png";
  if (sig.subarray(0, 4).toString("latin1") === "RIFF" && sig.subarray(8, 12).toString("latin1") === "WEBP") return "image/webp";
  if (sig.subarray(4, 8).toString("latin1") === "ftyp") return "video/mp4";
  return null;
}

export function mimeDari(abs: string): string {
  const ext = (abs.split(".").pop() || "").toLowerCase();
  if (EKSTENSI[ext]?.mime.startsWith("image/")) {
    try {
      const fd = fs.openSync(abs, "r");
      const sig = Buffer.alloc(12);
      fs.readSync(fd, sig, 0, 12, 0);
      fs.closeSync(fd);
      const j = jenisIsi(sig);
      if (j && j.startsWith("image/")) return j;
    } catch {
      /* pakai ekstensi */
    }
  }
  return EKSTENSI[ext]?.mime || "application/octet-stream";
}

/** Daftar file media yang sudah ada: { "DfX/0.mp4": ukuran } (untuk sinkron hemat dari PC). */
export function daftarMedia(dir = MEDIA_DIR, awal = ""): Record<string, number> {
  const out: Record<string, number> = {};
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = awal ? `${awal}/${e.name}` : e.name;
    if (e.isDirectory()) Object.assign(out, daftarMedia(path.join(dir, e.name), rel));
    else if (!e.name.endsWith(".part")) out[rel] = fs.statSync(path.join(dir, e.name)).size;
  }
  return out;
}

/** Token pipeline (INGEST_TOKEN, min. 32 karakter), dibandingkan waktu-konstan. */
export function tokenIngestSah(req: NextRequest): boolean {
  const benar = process.env.INGEST_TOKEN || "";
  if (benar.length < 32) return false; // belum disetel -> semua ditolak
  const kiriman = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const a = Buffer.from(kiriman);
  const b = Buffer.from(benar);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
