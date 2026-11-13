import type { Metadata, Viewport } from "next";
import { Anton, Inter, Space_Mono } from "next/font/google";

// Font desain N8N. Variabel dipasang di <html> karena --font-display dkk. didefinisikan di :root.
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--nf-anton", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--nf-inter", display: "swap" });
const mono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--nf-mono", display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "H. Soni Daniswara, S.E. — Portal Resmi & Capaian Kinerja DPRD Kota Bandung",
  description:
    "Portal resmi H. Soni Daniswara, S.E. (Ketua Badan Kehormatan & Anggota Komisi IV DPRD Kota Bandung, Dapil 5). Cek data bantuan PIP, Rutilahu, KIP Kuliah, dan sampaikan aspirasi warga.",
  openGraph: {
    type: "website",
    siteName: "BANI MANTAP — H. Soni Daniswara, S.E.",
    title: "H. Soni Daniswara, S.E. — Portal Resmi & Capaian Kinerja",
    description: "Ketua Badan Kehormatan & Anggota Komisi IV DPRD Kota Bandung (Dapil 5). Cek bantuan PIP, Rutilahu, KIP Kuliah, dan sampaikan aspirasi warga.",
    images: [{ url: "/img/og_share.jpg", width: 1200, height: 630 }],
    locale: "id_ID",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a0b0e" };

// Pasang tema tersimpan SEBELUM halaman tampil (mencegah kedip gelap->terang)
const TEMA = `try{var t=localStorage.getItem('bm_theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-theme="dark" className={`${anton.variable} ${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: TEMA }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
