import fs from "fs";
import { describe, test, expect } from "vitest";

describe("CapaianInteractiveCharts component contract", () => {
  test("contains tabs for kecamatan, gender, and program distributions", () => {
    const code = fs.readFileSync("components/charts/CapaianInteractiveCharts.tsx", "utf8");
    expect(code).toContain("Sebaran per Kecamatan");
    expect(code).toContain("Demografi Gender");
    expect(code).toContain("Distribusi Program");
  });
});
