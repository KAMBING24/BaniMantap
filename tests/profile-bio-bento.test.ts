import fs from "fs";
import { describe, test, expect } from "vitest";

describe("ProfileBioBento component contract", () => {
  test("contains personal data, education, dapil regions, and legislative roles", () => {
    const code = fs.readFileSync("components/sections/ProfileBioBento.tsx", "utf8");
    expect(code).toContain("Data Pribadi & Latar Belakang");
    expect(code).toContain("21 Januari 1981");
    expect(code).toContain("Sarjana Ekonomi");
    expect(code).toContain("Dapil 5");
    expect(code).toContain("Komisi IV");
    expect(code).toContain("Badan Kehormatan");
  });
});
