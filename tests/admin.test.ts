import fs from "fs";
import { describe, test, expect } from "vitest";
import { keCsv, whereAspirasi, waInternasional, PERAN_UBAH_ASPIRASI } from "@/lib/aspirasi-admin";
import { sandiKuat } from "@/scripts/buat-admin";

const baris = (over: Partial<Record<string, unknown>> = {}) => ({
  trackingId: "ASP-2026-AAAA1111", createdAt: new Date("2026-11-13T00:00:00Z"), updatedAt: new Date("2026-11-13T00:00:00Z"),
  status: "Masuk", nama: "Budi", kontak: "081234567890", kecamatan: "Regol", kelurahan: "Ciseureuh",
  kategori: "Lainnya", pesan: "Halo", catatanAdmin: "", ...over,
}) as Parameters<typeof keCsv>[0][number];

describe("ekspor CSV", () => {
  test("header, BOM, dan kutip", () => {
    const csv = keCsv([baris({ pesan: 'kata "kutip", koma' })]);
    expect(csv.startsWith("﻿trackingId,createdAt")).toBe(true);
    expect(csv).toContain('"kata ""kutip"", koma"');
  });

  test("mencegah formula injection Excel", () => {
    for (const jahat of ["=HYPERLINK(\"x\")", "+1+1", "-2", "@SUM(A1)"]) {
      const csv = keCsv([baris({ nama: jahat })]);
      expect(csv).toContain(`"'${jahat.replace(/"/g, '""')}"`);
    }
  });
});

describe("filter kotak masuk", () => {
  test("status di luar daftar diabaikan", () => {
    expect(whereAspirasi({ status: "Hapus Semua" })).toEqual({});
    expect(whereAspirasi({ status: "Selesai" })).toEqual({ status: "Selesai" });
  });
  test("pencarian dipotong 100 karakter & mencari nomor tiket huruf besar", () => {
    const w = whereAspirasi({ q: "asp-2026" + "x".repeat(200) });
    const or = w.OR as { trackingId?: { contains: string } }[];
    expect(or[0].trackingId!.contains.length).toBe(100);
    expect(or[0].trackingId!.contains.startsWith("ASP-2026")).toBe(true);
  });
  test("nomor WA ke format internasional", () => {
    expect(waInternasional("0812-3456-7890")).toBe("6281234567890");
    expect(waInternasional("+6281234567890")).toBe("6281234567890");
  });
});

describe("akses admin", () => {
  test("TIM_DEWAN hanya bisa melihat, tidak mengubah aspirasi", () => {
    expect(PERAN_UBAH_ASPIRASI).not.toContain("TIM_DEWAN");
  });
  test("seed tidak lagi membuat akun admin bawaan", () => {
    expect(fs.readFileSync("prisma/seed.ts", "utf8")).not.toMatch(/bcrypt|prisma\.user|passwordHash/);
  });
  test("aturan sandi kuat", () => {
    expect(sandiKuat("pendek1")).toMatch(/12/);
    expect(sandiKuat("hanyahurufsaja")).toMatch(/huruf dan angka/);
    expect(sandiKuat("banimantap123456")).toMatch(/mudah/);
    expect(sandiKuat("Kopi-Hitam-2026-Bandung")).toBeNull();
  });
  test("middleware melindungi admin & API admin", () => {
    const mw = fs.readFileSync("middleware.ts", "utf8");
    expect(mw).toContain('"/admin/:path*"');
    expect(mw).toContain('"/api/admin/:path*"');
    expect(mw).toContain('"/api/upload"');
  });
});
