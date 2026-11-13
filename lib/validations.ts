import { z } from "zod";

export const cekPIPSchema = z.object({
  nama: z.string().min(3),
  sekolah: z.string().optional(),
  nisn: z.string().optional(),
  ibu: z.string().optional(),
});

export const KECAMATAN_ASPIRASI = ["Bojongloa Kaler", "Astana Anyar", "Regol", "Lainnya"] as const;

export const KATEGORI_ASPIRASI = [
  "Pendidikan & Beasiswa PIP",
  "Bantuan Rutilahu / Bedah Rumah",
  "Kesehatan, BPJS & Ambulan",
  "Pelatihan Kerja & UMKM",
  "Infrastruktur Lingkungan Gang/Selokan",
  "Lainnya",
] as const;

export const STATUS_ASPIRASI = ["Masuk", "Diproses", "Diteruskan ke Dinas", "Selesai", "Ditolak"] as const;

const teks = (min: number, max: number, label: string) =>
  z
    .string({ required_error: `${label} wajib diisi` })
    .trim()
    .min(min, `${label} minimal ${min} karakter`)
    .max(max, `${label} maksimal ${max} karakter`);

export const aspirasiSchema = z.object({
  nama: teks(3, 100, "Nama"),
  kontak: z
    .string({ required_error: "Nomor WhatsApp wajib diisi" })
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine((v) => /^(\+?62|0)8\d{7,12}$/.test(v), "Nomor WhatsApp tidak valid (contoh: 081234567890)"),
  kecamatan: z.enum(KECAMATAN_ASPIRASI, { errorMap: () => ({ message: "Pilih kecamatan" }) }),
  kelurahan: z.string().trim().max(120, "Kelurahan maksimal 120 karakter").optional().default(""),
  kategori: z.enum(KATEGORI_ASPIRASI, { errorMap: () => ({ message: "Pilih kategori" }) }),
  pesan: teks(10, 2000, "Uraian aspirasi"),
  // Jebakan bot: kolom tersembunyi yang harus kosong
  website: z.string().max(0).optional().default(""),
});

export type AspirasiInput = z.infer<typeof aspirasiSchema>;

export const cekNikSchema = z.object({
  nik: z
    .string()
    .transform((v) => v.replace(/\D/g, ""))
    .refine((v) => v.length === 16, "NIK harus 16 digit"),
});

export const ubahStatusSchema = z.object({
  status: z.enum(STATUS_ASPIRASI),
  catatanAdmin: z.string().trim().max(2000).optional(),
});
