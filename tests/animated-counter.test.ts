import fs from "fs";
import { describe, test, expect } from "vitest";

describe("AnimatedCounter component contract", () => {
  test("contains framer-motion animation, locale formatting, and inView trigger", () => {
    const code = fs.readFileSync("components/ui/AnimatedCounter.tsx", "utf8");
    expect(code).toContain("useInView");
    expect(code).toContain("animate");
    expect(code).toContain("toLocaleString");
  });
});
