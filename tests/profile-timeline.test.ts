import fs from "fs";
import { describe, test, expect } from "vitest";

describe("ProfileTimeline component contract", () => {
  test("contains career & activism milestones from 2014 to 2026", () => {
    const code = fs.readFileSync("components/sections/ProfileTimeline.tsx", "utf8");
    expect(code).toContain("Perjalanan & Linimasa Pengabdian");
    expect(code).toContain("2014–2022");
    expect(code).toContain("Relawan Bongsor");
    expect(code).toContain("TESPOIN");
    expect(code).toContain("9.362 Suara");
    expect(code).toContain("Ketua Badan Kehormatan");
  });
});
