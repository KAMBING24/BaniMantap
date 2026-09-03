import fs from "fs";
import { describe, test, expect } from "vitest";

describe("CapaianHero component contract", () => {
  test("contains transparency badge, total SK counter, and CTA action", () => {
    const code = fs.readFileSync("components/sections/CapaianHero.tsx", "utf8");
    expect(code).toContain("Transparansi Publik");
    expect(code).toContain("Data Realisasi Advokasi Dewan");
    expect(code).toContain("Cek Nama di SK");
    expect(code).toContain("hero-mesh-gradient");
  });
});
