import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sesiAdmin } from "@/auth";
import { hapusCacheBerita } from "@/lib/berita";
import { PERAN_KELOLA_BERITA } from "@/lib/aspirasi-admin";

// Sembunyikan / tampilkan satu berita di web publik
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await sesiAdmin(PERAN_KELOLA_BERITA))) return NextResponse.json({ error: "Tidak punya izin" }, { status: 403 });
  const parsed = z.object({ disembunyikan: z.boolean() }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Data tidak valid" }, { status: 400 });
  const { id } = await params;
  try {
    const b = await prisma.berita.update({ where: { id }, data: { disembunyikan: parsed.data.disembunyikan }, select: { id: true, disembunyikan: true } });
    hapusCacheBerita();
    return NextResponse.json(b);
  } catch {
    return NextResponse.json({ error: "Berita tidak ditemukan" }, { status: 404 });
  }
}
