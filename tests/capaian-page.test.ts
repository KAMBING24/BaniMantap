import fs from "fs";
import { describe, test, expect } from "vitest";

describe("CapaianPage assembly contract", () => {
  test("assembles all core sections and dynamic aggregator data", () => {
    const code = fs.readFileSync("app/(public)/capaian/page.tsx", "utf8");
    expect(code).toContain("CapaianHero");
    expect(code).toContain("CapaianStatsGrid");
    expect(code).toContain("CapaianInteractiveCharts");
    expect(code).toContain("CapaianExplorer");
    expect(code).toContain("getAgregat");
  });
});
