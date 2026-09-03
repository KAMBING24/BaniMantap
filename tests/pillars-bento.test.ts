import fs from "fs";
import { describe, test, expect } from "vitest";

describe("PillarsBento component contract", () => {
  test("contains 3 pillars with verification stats, bongsor, and aspirasi tracking", () => {
    const code = fs.readFileSync("components/sections/PillarsBento.tsx", "utf8");
    expect(code).toContain("Tiga Jalan Pelayanan Publik");
    expect(code).toContain("Capaian Advokasi Dewan");
    expect(code).toContain("Relawan Bongsor");
    expect(code).toContain("Aspirasi Warga");
    expect(code).toContain("Hotline 24 Jam");
    expect(code).toContain("Kirim Aspirasi Sekarang");
  });
});
