// Build khusus Vercel (otomatis dipakai Vercel lewat script "vercel-build" di package.json).
// 1. Kalau database sudah dihubungkan (DATABASE_URL ada), tabel dibuat/diperbarui dengan
//    `prisma migrate deploy` — lewat koneksi langsung (DATABASE_URL_UNPOOLED dari Neon) karena
//    migrasi tidak boleh lewat pooler.
// 2. Lalu `next build` seperti biasa. Tanpa database, situs tetap jadi (Cek NIK & Aspirasi 503).
// Di PC & VPS script ini tidak dipakai: di sana tetap `npm run build`.
import { execSync } from "node:child_process";

const jalankan = (cmd, env = process.env) => execSync(cmd, { stdio: "inherit", env });

if (process.env.DATABASE_URL) {
  const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  console.log("[vercel-build] database terhubung -> prisma migrate deploy");
  jalankan("npx prisma migrate deploy", { ...process.env, DATABASE_URL: url });
} else {
  console.log("[vercel-build] DATABASE_URL belum ada -> lewati migrasi (Cek NIK & Aspirasi belum aktif)");
}
jalankan("npx next build");
