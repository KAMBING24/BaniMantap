import fs from "fs";
import { describe, test, expect } from "vitest";

describe("HomePage page assembly contract", () => {
  test("assembles all core sections and dynamic data", () => {
    const code = fs.readFileSync("app/(public)/page.tsx", "utf8");
    expect(code).toContain("Hero");
    expect(code).toContain("QuickTracker");
    expect(code).toContain("PillarsBento");
    expect(code).toContain("DapilOverview");
    expect(code).toContain("EmergencyBanner");
    expect(code).toContain("getAgregat");
  });
});
