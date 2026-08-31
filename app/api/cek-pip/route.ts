import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { normalizeName } from "@/lib/crypto";
import { cekPIPSchema } from "@/lib/validations";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!rateLimit(ip, 5, 60000)) return NextResponse.json({ error: "Terlalu banyak percobaan, coba lagi 1 menit" }, { status: 429 });
  const body = await req.json();
  const parsed = cekPIPSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Data tidak valid" }, { status: 400 });
  const { nama } = parsed.data;
  const normalized = normalizeName(nama);
  let row = null;
  try {
    row = await prisma.penerima.findFirst({ where: { namaNormalized: normalized } });
  } catch {
    // fallback: if DB down, return not found but don't crash
    return NextResponse.json({ found: false, note: "DB offline, fallback" });
  }
  if (!row) return NextResponse.json({ found: false });
  return NextResponse.json({ found: true, program: row.program, skNomor: row.skNomor });
}
