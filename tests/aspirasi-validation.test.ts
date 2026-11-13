import { describe, it, expect } from "vitest";
import { aspirasiSchema, cekNikSchema } from "@/lib/validations";
import { encrypt, decrypt } from "@/lib/crypto";

const valid = {
  nama: "Budi Setiawan",
  kontak: "0812-3456 7890",
  kecamatan: "Bojongloa Kaler",
  kelurahan: "Babakan Asih RT 04 RW 02",
  kategori: "Infrastruktur Lingkungan Gang/Selokan",
  pesan: "Selokan di gang kami mampet setiap hujan deras.",
};

describe("validasi aspirasi", () => {
  it("menerima isian lengkap & merapikan nomor WA", () => {
    const r = aspirasiSchema.safeParse(valid);
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.kontak).toBe("081234567890");
  });

  it("menolak nomor WA tidak valid", () => {
    expect(aspirasiSchema.safeParse({ ...valid, kontak: "12345" }).success).toBe(false);
  });

  it("menolak kategori/kecamatan di luar daftar", () => {
    expect(aspirasiSchema.safeParse({ ...valid, kategori: "Apa saja" }).success).toBe(false);
    expect(aspirasiSchema.safeParse({ ...valid, kecamatan: "Jakarta" }).success).toBe(false);
  });

  it("menolak pesan terlalu pendek/panjang", () => {
    expect(aspirasiSchema.safeParse({ ...valid, pesan: "pendek" }).success).toBe(false);
    expect(aspirasiSchema.safeParse({ ...valid, pesan: "x".repeat(2001) }).success).toBe(false);
  });

  it("jebakan bot: kolom website harus kosong", () => {
    expect(aspirasiSchema.safeParse({ ...valid, website: "http://spam" }).success).toBe(false);
  });
});

describe("validasi cek NIK", () => {
  it("hanya 16 digit", () => {
    expect(cekNikSchema.safeParse({ nik: "3273 0101 0190 0001" }).success).toBe(true);
    expect(cekNikSchema.safeParse({ nik: "3273" }).success).toBe(false);
  });
});

describe("enkripsi kontak", () => {
  it("bolak-balik & acak per enkripsi", () => {
    const a = encrypt("081234567890");
    expect(a).not.toBe(encrypt("081234567890"));
    expect(decrypt(a)).toBe("081234567890");
  });

  it("menolak jalan tanpa kunci yang benar", () => {
    const asli = process.env.ENCRYPTION_KEY;
    process.env.ENCRYPTION_KEY = "a".repeat(64);
    expect(() => encrypt("x")).toThrow(/ENCRYPTION_KEY/);
    process.env.ENCRYPTION_KEY = "";
    expect(() => encrypt("x")).toThrow(/ENCRYPTION_KEY/);
    process.env.ENCRYPTION_KEY = asli;
  });
});
