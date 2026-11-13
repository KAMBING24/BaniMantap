import "./n8n.css";
import { NavBar } from "@/components/n8n/NavBar";
import { SiteFooter } from "@/components/n8n/SiteFooter";

// Tata letak publik dengan desain web N8N (gelap + neon)
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      <main className="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}
