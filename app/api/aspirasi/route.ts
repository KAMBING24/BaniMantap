import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { aspirasiSchema } from "@/lib/validations";
import { encrypt } from "@/lib/crypto";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const GANGGUAN = "Sistem aspirasi sedang gangguan. Aspirasi Anda BELUM tersimpan, mohon coba lagi beberapa saat lagi.";

// Nomor lacak acak (tidak bisa ditebak dari urutan/waktu): ASP-2026-7K3QH9XA
function buatTrackingId(): string {
  const huruf = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const acak = Array.from(crypto.randomBytes(8), (b) => huruf[b % huruf.length]).join("");
  return `ASP-${new Date().getFullYear()}-${acak}`;
}

export async function POST(req: NextRequest) {
  if (!rateLimit(`aspirasi:${clientIp(req)}`, 5, 10 * 60_000)) {
    return NextResponse.json({ error: "Terlalu banyak pengiriman. Coba lagi 10 menit lagi." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Format data tidak valid" }, { status: 400 });
  }

  const parsed = aspirasiSchema.safeParse(body);
  if (!parsed.success) {
    const fields = parsed.error.flatten().fieldErrors;
    return NextResponse.json({ error: "Mohon periksa kembali isian Anda", fields }, { status: 400 });
  }
  const { nama, kontak, kecamatan, kelurahan, kategori, pesan, website } = parsed.data;
  if (website) return NextResponse.json({ error: "Ditolak" }, { status: 400 }); // bot

  const trackingId = buatTrackingId();
  try {
    await prisma.aspirasi.create({
      data: {
        trackingId,
        nama,
        kontak: encrypt(kontak),
        kecamatan,
        kelurahan,
        kategori,
        pesan,
        status: "Masuk",
        riwayat: [{ status: "Masuk", at: new Date().toISOString(), oleh: "warga" }],
      },
    });
  } catch (err) {
    // JANGAN pernah membalas nomor lacak palsu: warga harus tahu aspirasinya belum tersimpan
    console.error("[aspirasi] gagal menyimpan:", err);
    return NextResponse.json({ error: GANGGUAN }, { status: 503 });
  }
  return NextResponse.json({ trackingId }, { status: 201 });
}

// Cek status oleh warga: hanya status & kategori, tanpa data pribadi
export async function GET(req: NextRequest) {
  const id = (req.nextUrl.searchParams.get("trackingId") || req.nextUrl.searchParams.get("id") || "").trim().toUpperCase();
  if (!/^ASP-\d{4}-[A-Z0-9]{8}$/.test(id)) {
    return NextResponse.json({ error: "Nomor lacak tidak valid" }, { status: 400 });
  }
  if (!rateLimit(`aspirasi-cek:${clientIp(req)}`, 20, 60_000)) {
    return NextResponse.json({ error: "Terlalu banyak percobaan, coba lagi 1 menit" }, { status: 429 });
  }
  try {
    const row = await prisma.aspirasi.findUnique({
      where: { trackingId: id },
      select: { trackingId: true, status: true, kategori: true, createdAt: true, updatedAt: true },
    });
    if (!row) return NextResponse.json({ error: "Nomor lacak tidak ditemukan" }, { status: 404 });
    return NextResponse.json(row);
  } catch (err) {
    console.error("[aspirasi] gagal membaca:", err);
    return NextResponse.json({ error: "Sistem sedang gangguan, coba lagi nanti" }, { status: 503 });
  }
}
