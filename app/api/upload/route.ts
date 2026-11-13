import { NextRequest, NextResponse } from "next/server";
import { parseCapaianExcel, parseBongsorExcel } from "@/lib/excel-parser";
import { prisma } from "@/lib/prisma";
import { sesiAdmin } from "@/auth";
import { PERAN_UPLOAD } from "@/lib/aspirasi-admin";

export async function POST(req: NextRequest) {
  if (!(await sesiAdmin(PERAN_UPLOAD))) return NextResponse.json({ error: "Tidak punya izin upload" }, { status: 403 });
  const form = await req.formData();
  const file = form.get("file") as File | null;
  const type = form.get("type") as string | null;
  if (!file) return NextResponse.json({ error: "File required" }, { status: 400 });
  // Batas ukuran & jenis file (area ini juga dikunci login admin lewat middleware.ts)
  if (file.size > 15 * 1024 * 1024) return NextResponse.json({ error: "File maksimal 15 MB" }, { status: 413 });
  if (!/\.xlsx?$/i.test(file.name)) return NextResponse.json({ error: "Hanya file Excel (.xlsx/.xls)" }, { status: 415 });
  const buf = Buffer.from(await file.arrayBuffer());
  const name = file.name.toLowerCase();
  const isBongsor = type === "bongsor" || name.includes("bongsor");
  try {
    if (isBongsor) {
      const { laporan } = parseBongsorExcel(buf);
      let inserted = 0;
      try {
        for (const r of laporan) {
          await prisma.bongsorLaporan.create({
            data: {
              tanggal: new Date(r.tanggal || Date.now()),
              namaPasien: r.namaPasien,
              jk: r.jk,
              alamat: r.kelurahan,
              kecamatan: r.kecamatan,
              kelurahan: r.kelurahan,
              sakit: r.sakit,
              jknJenis: "",
              tujuan: r.tujuan,
              kendaraan: r.kendaraan,
              tim: r.tim,
            },
          });
          inserted++;
        }
      } catch {
        // DB offline — return parsed count only
      }
      return NextResponse.json({ message: "Bongsor parsed", count: laporan.length, inserted });
    } else {
      const { penerima, stats } = parseCapaianExcel(buf);
      let upserted = 0;
      try {
        for (const r of penerima) {
          await prisma.penerima.upsert({
            where: { nikHash: r.nikHash },
            update: {},
            create: r,
          });
          upserted++;
        }
      } catch {
        // DB offline — just preview
      }
      return NextResponse.json({ message: "Capaian parsed", count: penerima.length, upserted, stats });
    }
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
