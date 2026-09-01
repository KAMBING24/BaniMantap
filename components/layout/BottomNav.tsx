"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Beranda" },
  { href: "/capaian/cek-pip", label: "Cek PIP" },
  { href: "/aspirasi", label: "Aspirasi" },
  { href: "/relawan-bongsor", label: "Bongsor" },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden">
      <div className="grid grid-cols-4">
        {items.map((i) => {
          const active = i.href === "/" ? pathname === "/" : pathname.startsWith(i.href);
          return (
            <Link
              key={i.href}
              href={i.href}
              className={cn(
                "flex flex-col items-center py-3 text-[11px] font-medium cursor-pointer",
                active ? "text-emerald-700" : "text-slate-400"
              )}
            >
              {i.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
