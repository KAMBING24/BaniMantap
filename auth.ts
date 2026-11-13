import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { authConfig, type Role } from "./auth.config";

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  password: z.string().min(1).max(200),
});

// Hash palsu agar waktu respons sama saat email tidak terdaftar (cegah tebak email)
const HASH_PALSU = bcrypt.hashSync(`tidak-dipakai-${Math.random()}`, 12);

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(raw, request) {
        const parsed = loginSchema.safeParse(raw);
        if (!parsed.success) return null;
        const { email, password } = parsed.data;
        // Batasi tebak sandi: 5 percobaan / 15 menit per email dan per IP
        const ip = request?.headers?.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
        if (!rateLimit(`login:${email}`, 5, 15 * 60_000) || !rateLimit(`login-ip:${ip}`, 20, 15 * 60_000)) return null;

        const user = await prisma.user.findUnique({ where: { email } });
        const ok = await bcrypt.compare(password, user?.passwordHash || HASH_PALSU);
        if (!user || !ok) return null;
        return { id: user.id, email: user.email, name: user.name, role: user.role as Role };
      },
    }),
  ],
});

/** Sesi admin di server (route handler / server component), dengan cek peran. */
export async function sesiAdmin(peranDiizinkan?: Role[]) {
  const s = await auth();
  const role = (s?.user as { role?: Role } | undefined)?.role;
  if (!s?.user || !role) return null;
  if (peranDiizinkan && !peranDiizinkan.includes(role)) return null;
  return { ...s.user, role } as { id?: string; name?: string | null; email?: string | null; role: Role };
}
