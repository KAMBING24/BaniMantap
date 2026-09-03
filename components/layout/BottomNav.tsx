"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, BarChart3, MessageSquareText, HeartHandshake } from "lucide-react";

const items = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/capaian/cek-pip", label: "Cek PIP", icon: BarChart3 },
  { href: "/aspirasi", label: "Aspirasi", icon: MessageSquareText },
  { href: "/relawan-bongsor", label: "Bongsor", icon: HeartHandshake },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav 
      aria-label="Navigasi Seluler Bawah"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-stone-200/90 bg-white/95 backdrop-blur-md md:hidden shadow-[0_-4px_16px_rgba(0,0,0,0.04)]"
      style={{ paddingBottom: "max(env(safe-area-inset-bottom, 0px), 6px)" }}
    >
      <div className="grid grid-cols-4 max-w-md mx-auto">
        {items.map((i) => {
          const active = i.href === "/" ? pathname === "/" : pathname.startsWith(i.href);
          const Icon = i.icon;
          return (
            <Link
              key={i.href}
              href={i.href}
              className={cn(
                "flex flex-col items-center justify-center min-h-[52px] py-1.5 px-1 cursor-pointer transition-all active:scale-95",
                active ? "text-emerald-900 font-bold" : "text-slate-500 hover:text-slate-800"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-center h-7 w-11 rounded-full transition-colors mb-0.5",
                  active ? "bg-emerald-100/80 text-emerald-900" : "text-slate-500"
                )}
              >
                <Icon className="w-4 h-4 stroke-[2.2]" />
              </div>
              <span className="text-[11px] leading-tight tracking-tight text-center">
                {i.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
