import { describe, it, expect } from "vitest";
import { hashNIK, encrypt, decrypt, normalizeName } from "@/lib/crypto";

describe("crypto", () => {
  it("hash consistent", () => {
    expect(hashNIK("3273041234567890")).toBe(hashNIK("3273041234567890"));
  });
  it("encrypt/decrypt roundtrip", () => {
    const c = encrypt("0812test");
    expect(decrypt(c)).toBe("0812test");
  });
  it("normalize", () => {
    expect(normalizeName("  Andini PUTRI  ")).toBe("andini putri");
  });
});
