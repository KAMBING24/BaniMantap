import type { Prisma } from "@prisma/client";
import type { Role } from "@/auth.config";
import { decrypt } from "@/lib/crypto";
import { STATUS_ASPIRASI } from "@/lib/aspirasi-opsi";

// Siapa boleh apa
export const PERAN_LIHAT_ASPIRASI: Role[] = ["SUPER_ADMIN", "TIM_ASPIRASI", "TIM_DEWAN"];
export const PERAN_UBAH_ASPIRASI: Role[] = ["SUPER_ADMIN", "TIM_ASPIRASI"];
export const PERAN_UPLOAD: Role[] = ["SUPER_ADMIN", "TIM_DEWAN", "TIM_BONGSOR"];
export const PERAN_KELOLA_BERITA: Role[] = ["SUPER_ADMIN", "TIM_DEWAN"];

export type FilterAspirasi = { status?: string; kategori?: string; q?: string };

export function whereAspirasi(f: FilterAspirasi): Prisma.AspirasiWhereInput {
  const where: Prisma.AspirasiWhereInput = {};
  if (f.status && (STATUS_ASPIRASI as readonly string[]).includes(f.status)) where.status = f.status;
  if (f.kategori) where.kategori = f.kategori;
  const q = (f.q || "").trim().slice(0, 100);
  if (q) {
    where.OR = [
      { trackingId: { contains: q.toUpperCase() } },
      { nama: { contains: q, mode: "insensitive" } },
      { kelurahan: { contains: q, mode: "insensitive" } },
      { pesan: { contains: q, mode: "insensitive" } },
    ];
  }
  return where;
}

/** Kontak warga dibuka hanya untuk admin; data rusak tidak membuat halaman error. */
export function bukaKontak(enc: string): string {
  try {
    return decrypt(enc);
  } catch {
    return "(tidak bisa dibuka)";
  }
}

/** Nomor WA -> format 62xxx untuk tautan wa.me */
export function waInternasional(no: string): string {
  const d = no.replace(/\D/g, "");
  return d.startsWith("0") ? "62" + d.slice(1) : d;
}

type BarisEkspor = {
  trackingId: string; createdAt: Date; updatedAt: Date; status: string; nama: string; kontak: string;
  kecamatan: string; kelurahan: string; kategori: string; pesan: string; catatanAdmin: string;
};

export const KOLOM_EKSPOR: (keyof BarisEkspor)[] = [
  "trackingId", "createdAt", "updatedAt", "status", "nama", "kontak", "kecamatan", "kelurahan", "kategori", "pesan", "catatanAdmin",
];

/** CSV aman Excel: kutip semua sel & cegah formula injection (=, +, -, @ di awal). */
export function keCsv(rows: BarisEkspor[]): string {
  const sel = (v: unknown) => {
    let s = v instanceof Date ? v.toISOString() : String(v ?? "");
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return `"${s.replace(/"/g, '""')}"`;
  };
  const isi = rows.map((r) => KOLOM_EKSPOR.map((k) => sel(r[k])).join(","));
  return "﻿" + [KOLOM_EKSPOR.join(","), ...isi].join("\r\n"); // BOM agar Excel membaca UTF-8
}
