import { NextRequest, NextResponse } from "next/server";
import { daftarMedia, tokenIngestSah } from "@/lib/media";

// Daftar media yang sudah ada di web, agar pipeline hanya mengirim file baru/berubah.
export async function GET(req: NextRequest) {
  if (!tokenIngestSah(req)) return NextResponse.json({ error: "Token ingest tidak sah" }, { status: 401 });
  return NextResponse.json({ media: daftarMedia() });
}
