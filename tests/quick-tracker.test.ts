import fs from "fs";
import { describe, test, expect } from "vitest";

describe("QuickTracker component contract", () => {
  test("contains search input, categories, and verification trigger", () => {
    const code = fs.readFileSync("components/sections/QuickTracker.tsx", "utf8");
    expect(code).toContain("Pusat Pengecekan Bantuan Warga");
    expect(code).toContain("Cari Nama Siswa atau NIK");
    expect(code).toContain("PIP Sekolah");
    expect(code).toContain("KIP Kuliah");
    expect(code).toContain("Cek Status");
  });
});
