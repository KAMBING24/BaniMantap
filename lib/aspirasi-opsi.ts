// Pilihan form aspirasi (tanpa zod, aman dipakai di browser)
export const KECAMATAN_ASPIRASI = ["Bojongloa Kaler", "Astana Anyar", "Regol", "Lainnya"] as const;

export const KATEGORI_ASPIRASI = [
  "Pendidikan & Beasiswa PIP",
  "Bantuan Rutilahu / Bedah Rumah",
  "Kesehatan, BPJS & Ambulan",
  "Pelatihan Kerja & UMKM",
  "Infrastruktur Lingkungan Gang/Selokan",
  "Lainnya",
] as const;

export const STATUS_ASPIRASI = ["Masuk", "Diproses", "Diteruskan ke Dinas", "Selesai", "Ditolak"] as const;
