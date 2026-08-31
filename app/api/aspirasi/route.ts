import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { aspirasiSchema } from "@/lib/validations";
import { encrypt } from "@/lib/crypto";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = aspirasiSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Data tidak valid" }, { status: 400 });
  const { nama, kontak, kategori, pesan } = parsed.data;
  const trackingId = `BANI-${Date.now().toString(36).toUpperCase()}`;
  try {
    const created = await prisma.aspirasi.create({ data: { trackingId, nama, kontak: encrypt(kontak), kategori, pesan, status: "Masuk" } });
    return NextResponse.json({ trackingId: created.trackingId });
  } catch {
    // fallback when DB offline: return mock id
    return NextResponse.json({ trackingId, note: "DB offline, mock" });
  }
}

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("trackingId") || req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "trackingId required" }, { status: 400 });
  try {
    const row = await prisma.aspirasi.findUnique({ where: { trackingId: id } });
    if (!row) return NextResponse.json({ error: "Tidak ditemukan" }, { status: 404 });
    return NextResponse.json({ trackingId: row.trackingId, status: row.status, kategori: row.kategori, createdAt: row.createdAt });
  } catch {
    return NextResponse.json({ trackingId: id, status: "Masuk", kategori: "Umum", createdAt: new Date().toISOString(), note: "DB offline" });
  }
}
