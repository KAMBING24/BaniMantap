import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { tokenIngestSah } from "@/lib/media";
import { hapusCacheBerita, parseTanggal } from "@/lib/berita";

// Terima daftar berita lengkap dari pipeline Python (hasil sync_berita_feeds.py).
// Isi tabel Berita diganti mengikuti daftar ini; tanda "disembunyikan" dari admin dipertahankan.

const teks = (max: number) => z.string().max(max).optional();
// Tautan luar harus http(s); path lokal harus aman (huruf/angka/._-/ tanpa "..")
const tautan = z
  .string()
  .max(2048) // link pengalihan Google News bisa >600 karakter
  .refine((v) => v === "" || /^https?:\/\/\S+$/i.test(v) || (/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(v) && !v.includes("..")), "tautan/path tidak sah")
  .optional();
const angka = z.union([z.number(), z.string().max(20), z.null()]).optional();

const itemSchema = z.object({
  id: z.string().min(1).max(120).regex(/^[A-Za-z0-9._:-]+$/),
  type: z.string().max(20),
  shortcode: teks(40),
  kategori: z.string().max(40),
  kategori_label: z.string().max(120),
  source: teks(120),
  source_badge: teks(120),
  judul: z.string().min(1).max(400),
  tanggal: z.string().max(40),
  lokasi: teks(200),
  ringkasan: z.string().max(3000),
  narasi_lengkap: teks(30000),
  thumbnail: tautan,
  image_large: tautan,
  video_url: tautan,
  media_url: tautan,
  instagram_url: tautan,
  stats: teks(200),
  likes: angka,
  comments: angka,
});

// min(1): daftar kosong (mis. sinkron error) tidak boleh menghapus semua berita di web
const bodySchema = z.object({ berita: z.array(itemSchema).min(1).max(1000) });

export async function POST(req: NextRequest) {
  if (!tokenIngestSah(req)) return NextResponse.json({ error: "Token ingest tidak sah" }, { status: 401 });
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const contoh = parsed.error.issues.slice(0, 5).map((i) => `${i.path.join(".")}: ${i.message}`);
    return NextResponse.json({ error: "Data berita tidak valid", detail: contoh }, { status: 400 });
  }
  const items = parsed.data.berita;
  const ids = items.map((b) => b.id);
  if (new Set(ids).size !== ids.length) return NextResponse.json({ error: "id berita kembar" }, { status: 400 });

  try {
    await prisma.$transaction(
      async (tx) => {
        await tx.berita.deleteMany({ where: { id: { notIn: ids } } });
        for (const b of items) {
          const tanggal = parseTanggal(b.tanggal);
          await tx.berita.upsert({
            where: { id: b.id },
            create: { id: b.id, tanggal, data: b },
            update: { tanggal, data: b }, // disembunyikan tidak disentuh
          });
        }
      },
      { timeout: 60_000 },
    );
  } catch (err) {
    console.error("[ingest/berita] gagal:", err);
    return NextResponse.json({ error: "Gagal menyimpan berita" }, { status: 503 });
  }
  hapusCacheBerita();
  return NextResponse.json({ ok: true, jumlah: items.length });
}
