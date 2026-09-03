import fs from "fs";
import { describe, test, expect } from "vitest";

describe("Header component contract", () => {
  test("contains branding, Dapil 5, Aspirasi, and hotline", () => {
    const code = fs.readFileSync("components/layout/Header.tsx", "utf8");
    expect(code).toContain("BANI MANTAP");
    expect(code).toContain("Dapil 5 · Kota Bandung");
    expect(code).toContain("Hotline Bongsor");
    expect(code).toContain("Aspirasi");
    expect(code).toContain("mobileOpen");
  });
});
