import fs from "fs";
import { describe, test, expect } from "vitest";

describe("Hero component contract", () => {
  test("contains prestige layout, verified SK, and floating trust badges", () => {
    const code = fs.readFileSync("components/sections/Hero.tsx", "utf8");
    expect(code).toContain("hero-mesh-gradient");
    expect(code).toContain("Ketua Badan Kehormatan");
    expect(code).toContain("Ketua BK · Komisi IV DPRD Kota Bandung");
    expect(code).toContain("Relawan Bongsor");
    expect(code).toContain("Cek Status Bantuan");
  });
});
