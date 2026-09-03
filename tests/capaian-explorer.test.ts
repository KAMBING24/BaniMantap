import fs from "fs";
import { describe, test, expect } from "vitest";

describe("CapaianExplorer component contract", () => {
  test("contains kelurahan search input, district filters, and ward cards", () => {
    const code = fs.readFileSync("components/sections/CapaianExplorer.tsx", "utf8");
    expect(code).toContain("Eksplorasi Sebaran per Kelurahan");
    expect(code).toContain("Cari nama kelurahan");
    expect(code).toContain("Bojongloa Kaler");
    expect(code).toContain("Astana Anyar");
  });
});
