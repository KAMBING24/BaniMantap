import crypto from "crypto";

// Kunci AES-256 WAJIB disetel (64 karakter hex = 32 byte) di .env.
// Dulu ada nilai bawaan "aaaa…", sehingga data kontak warga bisa dibuka siapa pun
// yang tahu kodenya. Sekarang sistem menolak jalan tanpa kunci yang benar.
// Buat kunci baru:  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
function getKey(): Buffer {
  const hex = (process.env.ENCRYPTION_KEY || "").trim();
  if (!/^[0-9a-fA-F]{64}$/.test(hex) || /^(.)\1+$/.test(hex)) {
    throw new Error("ENCRYPTION_KEY belum disetel dengan benar (butuh 64 karakter hex acak)");
  }
  return Buffer.from(hex, "hex");
}

export function hashNIK(v: string): string {
  return crypto.createHash("sha256").update(v.trim()).digest("hex");
}

export function normalizeName(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

export function encrypt(text: string): string {
  const key = getKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const enc = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("hex")}:${tag.toString("hex")}:${enc.toString("hex")}`;
}

export function decrypt(cipherText: string): string {
  const key = getKey();
  const [ivH, tagH, encH] = cipherText.split(":");
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(ivH, "hex"));
  decipher.setAuthTag(Buffer.from(tagH, "hex"));
  return decipher.update(Buffer.from(encH, "hex")).toString("utf8") + decipher.final("utf8");
}
