import type { Viewport } from "next";
import "./n8n.css";
import "./hangat.css"; // gaya hangat (pilot Beranda + kerangka situs), menimpa n8n.css
import { NavBar } from "@/components/n8n/NavBar";
import { SiteFooter } from "@/components/n8n/SiteFooter";
import { AnimasiGulir } from "@/components/n8n/AnimasiGulir";

// viewport-fit=cover: tab bar bawah bisa memakai env(safe-area-inset-bottom) di iPhone berponi
export const viewport: Viewport = { themeColor: "#fbf7ef", viewportFit: "cover" };

// Tata letak publik dengan desain web N8N (gelap + neon)
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      <main className="main-content">{children}</main>
      <SiteFooter />
      <AnimasiGulir />
    </>
  );
}
