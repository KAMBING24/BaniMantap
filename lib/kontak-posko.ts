/**
 * Kontak resmi Posko BANI MANTAP — SATU sumber untuk Beranda, footer, dan halaman lain.
 *
 * Kolom bernilai null BELUM diisi tim: komponen menyembunyikan tombol/baris terkait
 * (tidak pernah menampilkan nomor karangan). Isi dengan data resmi yang boleh dipublikasikan.
 */
export const KONTAK_POSKO = {
  namaPosko: "Posko BANI MANTAP",
  /** Nomor WhatsApp posko, format internasional tanpa "+", mis. "6281234567890". */
  whatsapp: null as string | null,
  /** Nomor telepon/WA ambulans 24 jam (boleh sama dengan posko). */
  ambulans: null as string | null,
  /** Alamat lengkap posko. */
  alamat: null as string | null,
  /** Jam layanan, mis. "Senin–Sabtu, 08.00–16.00 WIB". */
  jamLayanan: null as string | null,
  /** Titik posko (dicocokkan dengan Google Maps, 14 Nov 2026 — sama dengan pin di peta Capaian). */
  lat: -6.936795,
  lng: 107.5901802,
};

export const tautanWhatsApp = (nomor: string, pesan?: string) =>
  `https://wa.me/${nomor}${pesan ? `?text=${encodeURIComponent(pesan)}` : ""}`;

export const tautanPeta = () => `https://www.google.com/maps/search/?api=1&query=${KONTAK_POSKO.lat},${KONTAK_POSKO.lng}`;
