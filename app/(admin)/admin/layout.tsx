// Tailwind hanya untuk area admin (halaman publik memakai desain N8N di app/(public)/n8n.css)
import "../../globals.css";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-stone-50">
      <header className="border-b bg-white px-6 py-4"><div className="font-bold">Admin BANI MANTAP</div><div className="text-xs text-stone-500">SUPER_ADMIN • TIM_DEWAN • TIM_BONGSOR • TIM_ASPIRASI</div></header>
      <div className="flex"><aside className="w-56 border-r bg-white p-4 text-sm space-y-2"><div>Dashboard</div><div>Upload Excel</div><div>Aspirasi Inbox</div><div>Kabar CMS</div></aside><main className="flex-1 p-6">{children}</main></div>
    </div>
  );
}
