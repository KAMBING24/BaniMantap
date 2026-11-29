/**
 * Impor data penerima bantuan (untuk Cek NIK) ke database.
 *
 * Sumber: hasil `extract_capaian_data.py` (pipeline Python di H:\N8N\WEB BANI MANTAP),
 * yang sudah berisi token NIK (PBKDF2) + NIK tersamar — TANPA NIK mentah.
 *
 *   npm run db:import                       (folder bawaan)
 *   npm run db:import -- "D:\path\ke\data"  (folder lain)
 *
 * Tiap kategori diganti utuh dalam satu transaksi: kalau gagal di tengah, data lama tetap.
 */
import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

const DEFAULT_DIR = "H:/N8N/WEB BANI MANTAP/web/data";
const dir = process.argv[2] || process.env.BANTUAN_DATA_DIR || DEFAULT_DIR;

const FILES: Record<string, string> = {
  pip_sd: "pip_sd.json",
  pip_smp: "pip_smp.json",
  pip_sma: "pip_sma_smk.json",
  kip: "kip_data.json",
  rutilahu: "rutilahu_data.json",
  pelatihan: "pelatihan_peserta.json",
  disabilitas: "disabilitas_data.json",
};

type Row = Record<string, unknown>;
const str = (v: unknown) => (v === null || v === undefined || v === "" ? null : String(v));

export function mapRow(kategori: string, r: Row, idx: number) {
  const token = str(r.nik_lookup);
  // Format lama (SHA-256) / rusak ditolak. Penerima TANPA NIK tetap diimpor dengan token kosong:
  // ikut dihitung di angka capaian, tetapi tidak pernah cocok di Cek NIK (pencarian selalu 16 hex).
  if (token && !/^[0-9a-f]{16}$/.test(token)) return null;
  const kelas = [str(r.kelas), str(r.jenjang)].filter(Boolean).join(" · ");
  return {
    kategori,
    sumberId: str(r.id) ?? `${kategori}-${idx}`,
    nikToken: token ?? "",
    nama: str(r.nama) ?? "-",
    nikMasked: str(r.nik_masked) ?? "3273************",
    institusi: str(r.sekolah) ?? str(r.program) ?? str(r.kelurahan),
    detail: str(r.jenis_bantuan) ?? str(r.bidang) ?? (kelas || null),
    kelurahan: str(r.kelurahan),
    rw: str(r.rw),
    status: str(r.status),
    tahap: str(r.tahap),
  };
}

async function main() {
  if (!fs.existsSync(dir)) throw new Error(`Folder data tidak ditemukan: ${dir}`);
  const prisma = new PrismaClient();
  let total = 0;
  try {
    for (const [kategori, file] of Object.entries(FILES)) {
      const p = path.join(dir, file);
      if (!fs.existsSync(p)) {
        console.warn(`[lewati] ${file} tidak ada`);
        continue;
      }
      const raw = JSON.parse(fs.readFileSync(p, "utf8")) as Row[];
      const rows = raw.map((r, i) => mapRow(kategori, r, i)).filter((x): x is NonNullable<typeof x> => !!x);
      const ditolak = raw.length - rows.length;
      // sumberId unik per kategori (hindari bentrok bila file sumber punya id kembar)
      const seen = new Set<string>();
      for (const r of rows) {
        let id = r.sumberId;
        let n = 1;
        while (seen.has(id)) id = `${r.sumberId}#${++n}`;
        r.sumberId = id;
        seen.add(id);
      }
      await prisma.$transaction(
        async (tx) => {
          await tx.dataBantuan.deleteMany({ where: { kategori } });
          for (let i = 0; i < rows.length; i += 1000) {
            await tx.dataBantuan.createMany({ data: rows.slice(i, i + 1000) });
          }
        },
        { timeout: 120_000 },
      );
      total += rows.length;
      console.log(`[ok] ${kategori}: ${rows.length} data${ditolak ? `, ${ditolak} ditolak (token tidak valid)` : ""}`);
    }
    console.log(`Selesai: ${total} data penerima di database.`);
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  main().catch((e) => {
    console.error("[import gagal]", e.message);
    process.exit(1);
  });
}
