"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, BarChart3, MessageSquare, HeartHandshake } from "lucide-react";

const items = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/capaian/cek-pip", label: "Cek PIP", icon: BarChart3 },
  { href: "/aspirasi", label: "Aspirasi", icon: MessageSquare },
  { href: "/relawan-bongsor", label: "Bongsor", icon: HeartHandshake },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-stone-200 bg-white md:hidden">
      <div className="grid grid-cols-4">
        {items.map((i) => {
          const active = i.href === "/" ? pathname === "/" : pathname.startsWith(i.href);
          const Icon = i.icon;
          return (
            <Link
              key={i.href}
              href={i.href}
              className={cn(
                "flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-medium cursor-pointer transition-colors",
                active ? "text-emerald-800 font-semibold" : "text-slate-400"
              )}
            >
              <Icon className={cn("w-4 h-4", active ? "text-emerald-700" : "text-slate-300")} />
              <span>{i.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
