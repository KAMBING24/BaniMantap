// Tailwind hanya untuk area admin (halaman publik memakai desain N8N di app/(public)/n8n.css)
import "../../globals.css";
import { auth } from "@/auth";
import { TombolKeluar } from "@/components/admin/TombolKeluar";
import { MenuAdmin } from "@/components/admin/MenuAdmin";

export const metadata = { title: "Admin BANI MANTAP", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const s = await auth();
  const user = s?.user as { name?: string; role?: string } | undefined;

  if (!user) return <div className="min-h-screen bg-stone-50">{children}</div>; // halaman login

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="flex items-center justify-between gap-3 border-b bg-white px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <div className="font-bold">Admin BANI MANTAP</div>
          <div className="truncate text-xs text-stone-500">{user.name} · {user.role}</div>
        </div>
        <TombolKeluar />
      </header>
      {/* HP: menu jadi strip geser di bawah header; ≥768px: sidebar */}
      <MenuAdmin bentuk="strip" />
      <div className="flex">
        <MenuAdmin bentuk="samping" />
        <main className="min-w-0 flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
