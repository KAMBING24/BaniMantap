import fs from "fs";
import { describe, test, expect } from "vitest";

describe("ProfilPage assembly contract", () => {
  test("assembles all core sections of ProfilPage", () => {
    const code = fs.readFileSync("app/(public)/profil/page.tsx", "utf8");
    expect(code).toContain("ProfileHero");
    expect(code).toContain("ProfileBioBento");
    expect(code).toContain("ProfileValues");
    expect(code).toContain("ProfileTimeline");
    expect(code).toContain("ProfileCTA");
  });
});
