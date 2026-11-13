import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "./auth.config";

/**
 * Area admin wajib login (NextAuth, sesi JWT). Menggantikan kunci Basic Auth sementara.
 * - Halaman /admin/* tanpa login -> dialihkan ke /admin/login
 * - API /api/admin/* & /api/upload tanpa login -> 401 JSON
 * Cek PERAN dilakukan di tiap halaman/API (lihat sesiAdmin() di auth.ts).
 */
const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const masuk = !!req.auth?.user;
  if (pathname === "/admin/login") return NextResponse.next();
  if (!masuk) {
    if (pathname.startsWith("/api/")) return NextResponse.json({ error: "Butuh login admin" }, { status: 401 });
    // Pakai host permintaan yang sebenarnya (bukan NEXTAUTH_URL) agar benar di lokal & di VPS
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || req.nextUrl.host;
    const proto = req.headers.get("x-forwarded-proto") || req.nextUrl.protocol.replace(":", "");
    const url = new URL(`/admin/login?callbackUrl=${encodeURIComponent(pathname)}`, `${proto}://${host}`);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
});

export const config = { matcher: ["/admin/:path*", "/api/upload", "/api/admin/:path*"] };
