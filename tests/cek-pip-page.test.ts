import fs from "fs";
import { describe, test, expect } from "vitest";

describe("CekPIPPage & Form contract", () => {
  test("CekPIPForm contains full name input, privacy disclaimer, and submit button", () => {
    const code = fs.readFileSync("components/forms/CekPIPForm.tsx", "utf8");
    expect(code).toContain("Nama Lengkap Siswa / Penerima");
    expect(code).toContain("Periksa Status Sekarang");
    expect(code).toContain("hash terenkripsi");
  });

  test("CekPIPPage contains breadcrumb link and header", () => {
    const code = fs.readFileSync("app/(public)/capaian/cek-pip/page.tsx", "utf8");
    expect(code).toContain("Pengecekan Status Penerima SK");
    expect(code).toContain("CekPIPForm");
  });
});
