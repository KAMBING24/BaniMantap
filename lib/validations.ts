import { z } from "zod";
export const cekPIPSchema = z.object({
  nama: z.string().min(3),
  sekolah: z.string().optional(),
  nisn: z.string().optional(),
  ibu: z.string().optional(),
});
export const aspirasiSchema = z.object({
  nama: z.string().min(3),
  kontak: z.string().min(5),
  kategori: z.string().min(3),
  pesan: z.string().min(10),
});
