import { describe, it, expect } from "vitest";
describe("setup", () => {
  it("prisma client exists", async () => {
    const { prisma } = await import("@/lib/prisma");
    expect(prisma).toBeDefined();
  });
});
