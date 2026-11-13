import type { NextRequest } from "next/server";

// Pembatas sederhana di memori (cukup untuk 1 server). Di VPS dengan lebih dari
// 1 instance, ganti ke Redis (REDIS_URL sudah tersedia di docker-compose).
const store = new Map<string, { count: number; reset: number }>();

export function rateLimit(key: string, limit = 5, windowMs = 60000): boolean {
  const now = Date.now();
  const entry = store.get(key);
  if (!entry || now > entry.reset) {
    store.set(key, { count: 1, reset: now + windowMs });
    if (store.size > 10_000) {
      for (const [k, v] of store) if (now > v.reset) store.delete(k);
    }
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count++;
  return true;
}

/** IP klien. Di belakang nginx, header x-forwarded-for diisi nginx (ambil entri pertama). */
export function clientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "local";
}
