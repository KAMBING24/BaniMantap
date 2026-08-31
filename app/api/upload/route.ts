import { NextRequest, NextResponse } from "next/server";
import { parseCapaianExcel, parseBongsorExcel } from "@/lib/excel-parser";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const file = form.get("file") as File | null;
  const type = form.get("type") as string | null;
  if (!file) return NextResponse.json({ error: "File required" }, { status: 400 });
  const buf = Buffer.from(await file.arrayBuffer());
  try {
    if (type === "bongsor") {
      const { laporan } = parseBongsorExcel(buf);
      // Bulk insert (mock)
      return NextResponse.json({ message: "Bongsor parsed", count: laporan.length });
    } else {
      const { penerima, stats } = parseCapaianExcel(buf);
      return NextResponse.json({ message: "Capaian parsed", count: penerima.length, stats });
    }
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
