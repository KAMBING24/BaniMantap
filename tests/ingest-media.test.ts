import path from "path";
import { describe, test, expect } from "vitest";
import { MEDIA_DIR, jenisIsi, pathMediaAman } from "@/lib/media";
import { normalisasiPath, pathLokal } from "@/lib/berita";

describe("path media aman", () => {
  test("path sah diterima & tetap di dalam MEDIA_DIR", () => {
    const p = pathMediaAman("DfqqV2szuAl/0.mp4");
    expect(p).toBe(path.join(MEDIA_DIR, "DfqqV2szuAl", "0.mp4"));
    expect(pathMediaAman("assets/img/news/abc123.jpg")).not.toBeNull();
  });

  test.each([
    "../.env",
    "a/../../.env",
    "..%2F.env",
    "/etc/passwd",
    "a/b.js",
    "a/b.html",
    ".hidden/x.jpg",
    "a\\b.jpg",
    "",
    "a/".repeat(10) + "x.jpg",
  ])("path berbahaya ditolak: %s", (p) => {
    expect(pathMediaAman(p)).toBeNull();
  });
});

describe("jenis file dari isi", () => {
  test("mengenali JPEG, PNG, WebP, MP4", () => {
    expect(jenisIsi(Buffer.from("ffd8ffe000104a46494600", "hex"))).toBe("image/jpeg");
    expect(jenisIsi(Buffer.from("89504e470d0a1a0a00000000", "hex"))).toBe("image/png");
    expect(jenisIsi(Buffer.from("RIFF\x00\x00\x00\x00WEBP", "latin1"))).toBe("image/webp");
    expect(jenisIsi(Buffer.from("\x00\x00\x00\x18ftypmp42", "latin1"))).toBe("video/mp4");
  });
  test("menolak isi lain (mis. HTML/skrip menyamar jadi .jpg)", () => {
    expect(jenisIsi(Buffer.from("<script>alert"))).toBeNull();
  });
});

describe("path berita -> URL", () => {
  test("media lokal disajikan lewat /media", () => {
    expect(normalisasiPath("media/DfX/0.mp4")).toBe("/media/DfX/0.mp4");
    expect(normalisasiPath("assets/img/news/a.jpg")).toBe("/media/assets/img/news/a.jpg");
    expect(pathLokal("media/DfX/0.mp4")).toBe("DfX/0.mp4");
    expect(pathLokal("https://x.com/a.jpg")).toBeNull();
  });
});
