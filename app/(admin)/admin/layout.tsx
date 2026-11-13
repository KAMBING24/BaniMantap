// Tailwind hanya untuk area admin (halaman publik memakai desain N8N di app/(public)/n8n.css)
import "../../globals.css";
import Link from "next/link";
import { auth } from "@/auth";
import { TombolKeluar } from "@/components/admin/TombolKeluar";

export const metadata = { title: "Admin BANI MANTAP", robots: { index: false, follow: false } };

const MENU = [
  { href: "/admin", label: "Dasbor" },
  { href: "/admin/aspirasi", label: "Kotak Masuk Aspirasi" },
  { href: "/admin/berita", label: "Berita & Dokumentasi" },
  { href: "/admin/upload", label: "Upload Excel" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const s = await auth();
  const user = s?.user as { name?: string; role?: string } | undefined;

  if (!user) return <div className="min-h-screen bg-stone-50">{children}</div>; // halaman login

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="flex items-center justify-between border-b bg-white px-6 py-3">
        <div>
          <div className="font-bold">Admin BANI MANTAP</div>
          <div className="text-xs text-stone-500">{user.name} · {user.role}</div>
        </div>
        <TombolKeluar />
      </header>
      <div className="flex">
        <nav className="w-56 shrink-0 space-y-1 border-r bg-white p-4 text-sm" aria-label="Menu admin">
          {MENU.map((m) => (
            <Link key={m.href} href={m.href} className="block rounded-lg px-3 py-2 hover:bg-stone-100">{m.label}</Link>
          ))}
        </nav>
        <main className="min-w-0 flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
