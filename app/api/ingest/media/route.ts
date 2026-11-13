import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { EKSTENSI, jenisIsi, pathMediaAman, tokenIngestSah } from "@/lib/media";

// Terima satu file media dari pipeline (multipart: path + file). Ditulis atomik (.part -> rename).
export async function POST(req: NextRequest) {
  if (!tokenIngestSah(req)) return NextResponse.json({ error: "Token ingest tidak sah" }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const rel = String(form?.get("path") || "");
  const file = form?.get("file");
  const abs = pathMediaAman(rel);
  if (!abs || !(file instanceof File)) return NextResponse.json({ error: "path / file tidak sah" }, { status: 400 });

  const ext = (rel.split(".").pop() || "").toLowerCase();
  if (file.size === 0 || file.size > EKSTENSI[ext].maks) return NextResponse.json({ error: "Ukuran file tidak sah" }, { status: 413 });
  const buf = Buffer.from(await file.arrayBuffer());
  // Cek ISI file: gambar harus gambar sah (JPEG/PNG/WebP, apa pun ekstensinya), video harus MP4
  const jenis = jenisIsi(buf.subarray(0, 12));
  const cocok = ext === "mp4" ? jenis === "video/mp4" : !!jenis && jenis.startsWith("image/");
  if (!cocok) return NextResponse.json({ error: "Isi file tidak sesuai jenisnya" }, { status: 415 });

  fs.mkdirSync(path.dirname(abs), { recursive: true });
  const tmp = `${abs}.${process.pid}.part`;
  fs.writeFileSync(tmp, buf);
  fs.renameSync(tmp, abs);
  return NextResponse.json({ ok: true, path: rel, size: buf.length }, { status: 201 });
}
