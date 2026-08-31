import { describe, it, expect } from "vitest";
import { parseCapaianExcel } from "@/lib/excel-parser";
import fs from "fs";

describe("excel-parser", () => {
  it("parses PIP sheet", async () => {
    const buf = fs.readFileSync("DATA/PROJEK CAPAIAN DEWAN FINAL.xlsx");
    const { stats, penerima } = parseCapaianExcel(buf);
    expect(stats.total).toBeGreaterThan(5000);
    expect(stats.pip2025).toBe(2391);
    expect(penerima.length).toBeGreaterThan(1000);
  });
});
