import fs from "fs";
import { describe, test, expect } from "vitest";

describe("ProfileHero component contract", () => {
  test("contains full title, BK leadership, and electoral stats", () => {
    const code = fs.readFileSync("components/sections/ProfileHero.tsx", "utf8");
    expect(code).toContain("H. Soni Daniswara, S.E.");
    expect(code).toContain("Ketua Badan Kehormatan");
    expect(code).toContain("Komisi IV DPRD Kota Bandung");
    expect(code).toContain("9.362");
    expect(code).toContain("hero-mesh-gradient");
  });
});
