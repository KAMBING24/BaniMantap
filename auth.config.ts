import type { NextAuthConfig } from "next-auth";

// Konfigurasi ringan (tanpa database) — dipakai middleware di Edge runtime.
// Penyedia login (Prisma + bcrypt) ada di auth.ts.
export type Role = "SUPER_ADMIN" | "TIM_DEWAN" | "TIM_BONGSOR" | "TIM_ASPIRASI";

export const authConfig = {
  pages: { signIn: "/admin/login" },
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 }, // sesi 8 jam
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
  trustHost: true,
  providers: [],
  callbacks: {
    // Semua /admin & /api/admin wajib login, kecuali halaman login itu sendiri
    authorized({ auth, request }) {
      const { pathname } = request.nextUrl;
      if (pathname === "/admin/login") return true;
      return !!auth?.user;
    },
    jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: Role }).role;
        token.uid = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        (session.user as { role?: Role }).role = token.role as Role;
        (session.user as { id?: string }).id = token.uid as string;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
