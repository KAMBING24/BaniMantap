/**
 * Buat / ganti sandi akun admin. Sandi DIKETIK (tidak tampil di layar) dan tidak disimpan di kode.
 *
 *   npm run admin:buat -- email@contoh.id "Nama Lengkap" PERAN
 *
 * PERAN: SUPER_ADMIN | TIM_DEWAN | TIM_BONGSOR | TIM_ASPIRASI
 */
import readline from "readline";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const PERAN = ["SUPER_ADMIN", "TIM_DEWAN", "TIM_BONGSOR", "TIM_ASPIRASI"];

function tanyaRahasia(label: string): Promise<string> {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    const asli = (rl as unknown as { _writeToOutput: (s: string) => void })._writeToOutput;
    process.stdout.write(label);
    (rl as unknown as { _writeToOutput: (s: string) => void })._writeToOutput = (s: string) => {
      if (s.includes("\n") || s.includes("\r")) asli.call(rl, s);
      else asli.call(rl, "*");
    };
    rl.question("", (jawab) => {
      rl.close();
      process.stdout.write("\n");
      resolve(jawab);
    });
  });
}

export function sandiKuat(s: string): string | null {
  if (s.length < 12) return "minimal 12 karakter";
  if (!/[a-z]/i.test(s) || !/\d/.test(s)) return "harus mengandung huruf dan angka";
  if (/^(.)\1+$/.test(s) || /banimantap|password|admin123|12345678/i.test(s)) return "terlalu mudah ditebak";
  return null;
}

async function main() {
  const [email, nama, peran] = process.argv.slice(2);
  if (!email || !nama || !PERAN.includes(peran)) {
    console.log('Pakai: npm run admin:buat -- email@contoh.id "Nama Lengkap" PERAN');
    console.log(`PERAN: ${PERAN.join(" | ")}`);
    process.exit(1);
  }
  const s1 = await tanyaRahasia("Sandi baru   : ");
  const lemah = sandiKuat(s1);
  if (lemah) throw new Error(`Sandi ${lemah}`);
  const s2 = await tanyaRahasia("Ulangi sandi : ");
  if (s1 !== s2) throw new Error("Sandi tidak sama");

  const prisma = new PrismaClient();
  try {
    const passwordHash = await bcrypt.hash(s1, 12);
    const u = await prisma.user.upsert({
      where: { email: email.toLowerCase() },
      update: { name: nama, role: peran, passwordHash },
      create: { email: email.toLowerCase(), name: nama, role: peran, passwordHash },
    });
    console.log(`Akun siap: ${u.email} (${u.role})`);
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  main().catch((e) => {
    console.error("[gagal]", e.message);
    process.exit(1);
  });
}
