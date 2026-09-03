import fs from "fs";
import { describe, test, expect } from "vitest";

describe("ProfileValues component contract", () => {
  test("contains 4 core values of BANI MANTAP", () => {
    const code = fs.readFileSync("components/sections/ProfileValues.tsx", "utf8");
    expect(code).toContain("4 Prinsip Pengabdian BANI MANTAP");
    expect(code).toContain("Transparansi Tanpa Pamrih");
    expect(code).toContain("Advokasi Kesehatan Kerakyatan");
    expect(code).toContain("Kawal Masa Depan Pendidikan");
    expect(code).toContain("Hadir Langsung di Tengah Warga");
  });
});
