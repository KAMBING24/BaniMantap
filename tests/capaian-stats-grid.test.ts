import fs from "fs";
import { describe, test, expect } from "vitest";

describe("CapaianStatsGrid component contract", () => {
  test("contains 4 key performance indicator cards with badges and numbers", () => {
    const code = fs.readFileSync("components/sections/CapaianStatsGrid.tsx", "utf8");
    expect(code).toContain("Total Realisasi SK");
    expect(code).toContain("Beasiswa PIP Sekolah");
    expect(code).toContain("RUTILAHU");
    expect(code).toContain("KIP Kuliah & Ekraf");
  });
});
