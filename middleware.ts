import { NextRequest, NextResponse } from "next/server";

/**
 * Kunci area admin (sementara, sampai login admin penuh di Fase 3).
 * - /admin/* dan /api/upload, /api/admin/* wajib HTTP Basic Auth
 *   dengan ADMIN_USER + ADMIN_PASSWORD dari .env (password min. 12 karakter).
 * - Bila belum disetel: TERKUNCI TOTAL (503), bukan terbuka.
 * Dulu /api/upload bisa dipakai siapa saja untuk menulis data pasien ke database.
 */
export const config = { matcher: ["/admin/:path*", "/api/upload", "/api/admin/:path*"] };

function samaPersis(a: string, b: string): boolean {
  // perbandingan waktu-konstan (Edge runtime tidak punya crypto.timingSafeEqual)
  let beda = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) beda |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return beda === 0;
}

export function middleware(req: NextRequest) {
  const user = process.env.ADMIN_USER || "";
  const pass = process.env.ADMIN_PASSWORD || "";
  if (!user || pass.length < 12) {
    return new NextResponse("Area admin terkunci: ADMIN_USER / ADMIN_PASSWORD (min. 12 karakter) belum disetel di .env", { status: 503 });
  }
  const auth = req.headers.get("authorization") || "";
  if (auth.startsWith("Basic ")) {
    try {
      const [u, ...rest] = atob(auth.slice(6)).split(":");
      if (samaPersis(u, user) && samaPersis(rest.join(":"), pass)) return NextResponse.next();
    } catch {
      /* header rusak -> tolak */
    }
  }
  return new NextResponse("Butuh login admin", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Admin BANI MANTAP", charset="UTF-8"' } });
}
