import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sesiAdmin } from "@/auth";
import { PERAN_LIHAT_ASPIRASI, bukaKontak, keCsv, whereAspirasi } from "@/lib/aspirasi-admin";

// Ekspor aspirasi ke JSON / CSV (sesuai filter yang sedang dipakai). Berisi data pribadi warga:
// hanya peran yang berhak, dan unduhan tidak di-cache.
export async function GET(req: NextRequest) {
  const admin = await sesiAdmin(PERAN_LIHAT_ASPIRASI);
  if (!admin) return NextResponse.json({ error: "Tidak punya izin" }, { status: 403 });

  const sp = req.nextUrl.searchParams;
  const format = sp.get("format") === "csv" ? "csv" : "json";
  const rows = await prisma.aspirasi.findMany({
    where: whereAspirasi({ status: sp.get("status") || undefined, kategori: sp.get("kategori") || undefined, q: sp.get("q") || undefined }),
    orderBy: { createdAt: "desc" },
    take: 10_000,
  });
  const data = rows.map((r) => ({
    trackingId: r.trackingId, createdAt: r.createdAt, updatedAt: r.updatedAt, status: r.status, nama: r.nama,
    kontak: bukaKontak(r.kontak), kecamatan: r.kecamatan, kelurahan: r.kelurahan, kategori: r.kategori,
    pesan: r.pesan, catatanAdmin: r.catatanAdmin, riwayat: r.riwayat,
  }));
  const tgl = new Date().toISOString().slice(0, 10);
  const headers = { "Cache-Control": "no-store", "Content-Disposition": `attachment; filename="aspirasi-${tgl}.${format}"` };
  console.log(`[ekspor] ${admin.email} mengekspor ${data.length} aspirasi (${format})`);

  if (format === "csv") return new NextResponse(keCsv(data), { headers: { ...headers, "Content-Type": "text/csv; charset=utf-8" } });
  return new NextResponse(JSON.stringify({ diekspor: new Date().toISOString(), jumlah: data.length, aspirasi: data }, null, 2), {
    headers: { ...headers, "Content-Type": "application/json; charset=utf-8" },
  });
}
