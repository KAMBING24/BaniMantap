import type { Metadata, Viewport } from "next";
import { Anton, Inter, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";

// Font desain N8N. Variabel dipasang di <html> karena --font-display dkk. didefinisikan di :root.
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--nf-anton", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--nf-inter", display: "swap" });
// Gaya "hangat & merakyat" (Beranda baru): sans tebal yang ramah, pengganti Anton/mono
const jakarta = Plus_Jakarta_Sans({ weight: ["500", "600", "700", "800"], subsets: ["latin"], variable: "--nf-jakarta", display: "swap" });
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

export const viewport: Viewport = { themeColor: "#fbf7ef" };

// Pasang tema tersimpan SEBELUM halaman tampil (mencegah kedip gelap->terang)
// Bawaan: terang (gaya hangat). Pilihan pengunjung tersimpan di bm_theme.
const TEMA = `try{var d=document.documentElement,t=localStorage.getItem('bm_theme')==='dark'?'dark':'light';d.setAttribute('data-theme',t);d.style.colorScheme=t;if(t==='dark'){var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content','#15171a')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-theme="light" className={`${anton.variable} ${inter.variable} ${jakarta.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: TEMA }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
