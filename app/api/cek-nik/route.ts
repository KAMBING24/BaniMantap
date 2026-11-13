import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cekNikSchema } from "@/lib/validations";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { KATEGORI_BANTUAN, nikToken } from "@/lib/nik";

// Cek status bantuan berdasarkan NIK — dicari DI SERVER.
// Data penerima tidak lagi dikirim ke browser, jadi tidak bisa diunduh/ditebak massal.
export async function POST(req: NextRequest) {
  if (!rateLimit(`ceknik:${clientIp(req)}`, 10, 60_000)) {
    return NextResponse.json({ error: "Terlalu banyak pencarian. Coba lagi 1 menit lagi." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Format data tidak valid" }, { status: 400 });
  }
  const parsed = cekNikSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "NIK harus 16 digit" }, { status: 400 });
  }

  try {
    const token = await nikToken(parsed.data.nik);
    const rows = await prisma.dataBantuan.findMany({
      where: { nikToken: token },
      select: {
        kategori: true, sumberId: true, nama: true, nikMasked: true, institusi: true,
        detail: true, kelurahan: true, rw: true, status: true, tahap: true,
      },
      take: 10,
    });
    return NextResponse.json({
      found: rows.length > 0,
      hasil: rows.map((r) => ({ ...r, kategoriLabel: KATEGORI_BANTUAN[r.kategori] ?? r.kategori })),
    });
  } catch (err) {
    console.error("[cek-nik] gagal:", err);
    return NextResponse.json({ error: "Sistem sedang gangguan, coba lagi nanti" }, { status: 503 });
  }
}
