import crypto from "crypto";

function getKey(): Buffer {
  const hex = process.env.ENCRYPTION_KEY || "a".repeat(64);
  // Ensure 64 hex chars (32 bytes)
  const padded = hex.padEnd(64, "a").slice(0, 64);
  return Buffer.from(padded, "hex");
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
