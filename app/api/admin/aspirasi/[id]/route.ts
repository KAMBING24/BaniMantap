import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sesiAdmin } from "@/auth";
import { ubahStatusSchema } from "@/lib/validations";
import { PERAN_UBAH_ASPIRASI } from "@/lib/aspirasi-admin";

// Ubah status / catatan aspirasi (SUPER_ADMIN, TIM_ASPIRASI). Setiap perubahan dicatat di riwayat.
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await sesiAdmin(PERAN_UBAH_ASPIRASI);
  if (!admin) return NextResponse.json({ error: "Tidak punya izin mengubah aspirasi" }, { status: 403 });
  const { id } = await params;

  const parsed = ubahStatusSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Data tidak valid" }, { status: 400 });
  const { status, catatanAdmin } = parsed.data;

  try {
    const lama = await prisma.aspirasi.findUnique({ where: { id }, select: { riwayat: true, status: true } });
    if (!lama) return NextResponse.json({ error: "Aspirasi tidak ditemukan" }, { status: 404 });
    const riwayat = Array.isArray(lama.riwayat) ? lama.riwayat : [];
    const entri = { status, at: new Date().toISOString(), oleh: admin.name || admin.email || "admin", ...(catatanAdmin ? { catatan: catatanAdmin } : {}) };
    const baru = await prisma.aspirasi.update({
      where: { id },
      data: { status, ...(catatanAdmin !== undefined ? { catatanAdmin } : {}), riwayat: [...riwayat, entri] },
      select: { id: true, status: true, catatanAdmin: true, updatedAt: true },
    });
    return NextResponse.json(baru);
  } catch (err) {
    console.error("[admin/aspirasi] gagal ubah:", err);
    return NextResponse.json({ error: "Gagal menyimpan, coba lagi" }, { status: 503 });
  }
}
