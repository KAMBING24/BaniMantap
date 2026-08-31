import { describe, it, expect } from "vitest";
import { aggregateByKecamatan } from "@/lib/agregator";

describe("agregator", () => {
  it("aggregates", () => {
    expect(aggregateByKecamatan([{ kecamatan: "BOJONGLOA KALER" }, { kecamatan: "REGOL" }])).toEqual({
      "BOJONGLOA KALER": 1,
      REGOL: 1,
    });
  });
});
