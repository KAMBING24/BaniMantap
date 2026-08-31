"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const items = [
  { href: "/", label: "Beranda" },
  { href: "/capaian/cek-pip", label: "Cek PIP" },
  { href: "/aspirasi", label: "Aspirasi" },
  { href: "/relawan-bongsor", label: "Bongsor" },
];
export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-stone-200 bg-white lg:hidden">
      <div className="grid grid-cols-4">
        {items.map((i) => (
          <Link key={i.href} href={i.href} className={`flex flex-col items-center py-3 text-xs font-medium ${pathname === i.href ? "text-emerald-700" : "text-stone-500"}`}>
            {i.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
