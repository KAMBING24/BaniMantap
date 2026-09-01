import fs from "fs";
import { describe, test, expect } from "vitest";

describe("tokens", () => {
  test("globals.css has locked tokens", () => {
    const css = fs.readFileSync("app/globals.css", "utf8");
    expect(css).toContain("--primary: 160 84% 24%");
    expect(css).toContain("--accent");
    expect(css).toContain("focus-visible");
    expect(css).toContain("prefers-reduced-motion");
  });
  test("tailwind config has locked tokens", () => {
    const cfg = fs.readFileSync("tailwind.config.ts", "utf8");
    expect(cfg).toContain("#047857");
    expect(cfg).toContain("#D97706");
    expect(cfg).toContain("#F8FAFC");
    expect(cfg).toContain("#E2E8F0");
  });
});
