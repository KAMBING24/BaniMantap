import { NextResponse } from "next/server";
import { getBongsorAgregat } from "@/lib/agregator";
export async function GET() {
  const data = await getBongsorAgregat();
  return NextResponse.json(data);
}
