/** Buang emoji dari teks data (judul IG/berita) — gaya halaman tidak memakai emoji. */
export const tanpaEmoji = (t: string) =>
  t
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}]/gu, "")
    .replace(/\s{2,}/g, " ")
    .trim();
