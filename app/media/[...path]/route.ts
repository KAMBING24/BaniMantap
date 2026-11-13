import fs from "fs";
import path from "path";
import { Readable } from "stream";
import { NextRequest, NextResponse } from "next/server";
import { mimeDari, pathMediaAman } from "@/lib/media";

// Menyajikan media dari MEDIA_DIR, dengan dukungan Range (wajib agar video bisa diputar & digeser).
// Cadangan: aset lama "assets/img/..." yang ada di public/img (hasil sync awal).
export async function GET(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const rel = (await params).path.join("/");
  let abs = pathMediaAman(rel);
  if (abs && !fs.existsSync(abs) && rel.startsWith("assets/img/")) {
    const cadangan = path.join(process.cwd(), "public", "img", rel.slice("assets/img/".length));
    if (cadangan.startsWith(path.join(process.cwd(), "public", "img") + path.sep) && fs.existsSync(cadangan)) abs = cadangan;
  }
  if (!abs || !fs.existsSync(abs)) return new NextResponse("Tidak ditemukan", { status: 404 });

  const size = fs.statSync(abs).size;
  const headers: Record<string, string> = {
    "Content-Type": mimeDari(abs),
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=86400",
    "X-Content-Type-Options": "nosniff",
  };
  const range = req.headers.get("range");
  const m = range && /^bytes=(\d*)-(\d*)$/.exec(range);
  if (m) {
    let start = m[1] ? parseInt(m[1], 10) : size - parseInt(m[2] || "0", 10);
    let end = m[1] && m[2] ? parseInt(m[2], 10) : size - 1;
    if (!m[1]) end = size - 1;
    start = Math.max(0, start);
    end = Math.min(end, size - 1);
    if (start > end) return new NextResponse(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    const stream = Readable.toWeb(fs.createReadStream(abs, { start, end })) as ReadableStream;
    return new NextResponse(stream, {
      status: 206,
      headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) },
    });
  }
  const stream = Readable.toWeb(fs.createReadStream(abs)) as ReadableStream;
  return new NextResponse(stream, { headers: { ...headers, "Content-Length": String(size) } });
}
