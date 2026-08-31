import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BANI MANTAP - Baraya Soni Mantap | H. Soni Daniswara DPRD Kota Bandung Dapil 5",
  description: "Cek PIP, KIP Kuliah, RUTILAHU & pendampingan kesehatan Relawan Bongsor. 5.141+ warga terbantu. Aspirasi langsung ke H. Soni Daniswara.",
  openGraph: { title: "BANI MANTAP - Baraya Soni Mantap", description: "5.141+ Penerima Manfaat Terverifikasi (2024-2026)", type: "website" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
