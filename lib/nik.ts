import crypto from "crypto";

/**
 * Token pencarian NIK (v2) — WAJIB identik dengan pipeline Python
 * `H:\N8N\WEB BANI MANTAP\scripts\extract_capaian_data.py` (hash_nik):
 * PBKDF2-HMAC-SHA256, salt "BANI_MANTAP_NIK_V2_2026", 100.000 putaran, 8 byte -> 16 hex.
 * Data hasil ekstraksi Python bisa langsung diimpor tanpa NIK mentah.
 */
export const NIK_SALT_V2 = "BANI_MANTAP_NIK_V2_2026";
export const NIK_ITERATIONS = 100_000;

export function cleanNik(raw: string): string {
  return String(raw ?? "").replace(/\D/g, "");
}

export function isValidNik(raw: string): boolean {
  return /^\d{16}$/.test(cleanNik(raw));
}

export function nikToken(raw: string): Promise<string> {
  const nik = cleanNik(raw);
  return new Promise((resolve, reject) => {
    crypto.pbkdf2(nik, NIK_SALT_V2, NIK_ITERATIONS, 8, "sha256", (err, key) =>
      err ? reject(err) : resolve(key.toString("hex")),
    );
  });
}

export const KATEGORI_BANTUAN: Record<string, string> = {
  pip_sd: "PIP Tingkat SD",
  pip_smp: "PIP Tingkat SMP",
  pip_sma: "PIP Tingkat SMA/SMK",
  kip: "KIP Kuliah",
  rutilahu: "Bedah Rumah (Rutilahu)",
  pelatihan: "Pelatihan & Padat Karya",
  disabilitas: "Alat Bantu Disabilitas",
};
