import { describe, it, expect } from "vitest";
import { cleanNik, isValidNik, nikToken } from "@/lib/nik";
import { mapRow } from "@/scripts/import-bantuan";

describe("token NIK v2", () => {
  // Nilai acuan dihitung oleh pipeline Python (extract_capaian_data.py) untuk NIK rekaan
  it("identik dengan pipeline Python", async () => {
    expect(await nikToken("3273010101900001")).toBe("23ff50b7ce344d62");
    expect(await nikToken("3273999999999999")).toBe("610ebe818cf1cdae");
  });

  it("mengabaikan spasi & tanda strip", async () => {
    expect(await nikToken("3273-9999 9999 9999")).toBe("610ebe818cf1cdae");
    expect(cleanNik(" 3273 01-01 ")).toBe("32730101");
  });

  it("validasi 16 digit", () => {
    expect(isValidNik("3273010101900001")).toBe(true);
    expect(isValidNik("12345")).toBe(false);
  });
});

describe("pemetaan data impor", () => {
  it("memetakan kolom PIP", () => {
    const r = mapRow("pip_sd", { id: "PIP-1", nik_lookup: "23ff50b7ce344d62", nik_masked: "3273************", nama: "Andi", sekolah: "SDN 1", kelas: "4", jenjang: "SD", status: "ACC", tahap: "2" }, 0);
    expect(r).toMatchObject({ kategori: "pip_sd", sumberId: "PIP-1", institusi: "SDN 1", detail: "4 · SD", tahap: "2" });
  });

  it("menolak token format lama / rusak", () => {
    expect(mapRow("pip_sd", { nik_lookup: "abc" }, 0)).toBeNull();
    expect(mapRow("pip_sd", { nik_lookup: "a".repeat(64) }, 0)).toBeNull();
  });

  it("penerima tanpa NIK tetap dihitung, tapi tidak bisa dicari (token kosong ≠ token 16 hex)", () => {
    const r = mapRow("rutilahu", { id: "RTLH-1", nik_lookup: "", nama: "Warga", kelurahan: "KOPO", status: "Terealisasi" }, 0);
    expect(r).toMatchObject({ kategori: "rutilahu", nikToken: "", kelurahan: "KOPO" });
    expect(r!.nikToken).not.toMatch(/^[0-9a-f]{16}$/);
  });
});
