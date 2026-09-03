import fs from "fs";
import { describe, test, expect } from "vitest";

describe("DapilOverview & EmergencyBanner contract", () => {
  test("DapilOverview contains 4 subdistricts of Dapil 5", () => {
    const code = fs.readFileSync("components/sections/DapilOverview.tsx", "utf8");
    expect(code).toContain("Wilayah Pengabdian Dapil 5");
    expect(code).toContain("Kecamatan Regol");
    expect(code).toContain("Kecamatan Astana Anyar");
    expect(code).toContain("Kecamatan Bojongloa Kaler");
    expect(code).toContain("Kecamatan Bojongloa Kidul");
  });

  test("EmergencyBanner contains 24h hotline action", () => {
    const code = fs.readFileSync("components/sections/EmergencyBanner.tsx", "utf8");
    expect(code).toContain("Butuh Ambulans atau Pendampingan Medis?");
    expect(code).toContain("Hubungi Hotline 24 Jam");
  });
});
