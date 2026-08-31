import { NextResponse } from "next/server";
import { getAgregat } from "@/lib/agregator";
export async function GET() {
  const data = await getAgregat();
  return NextResponse.json(data, { headers: { "Cache-Control": "s-maxage=300" } });
}
