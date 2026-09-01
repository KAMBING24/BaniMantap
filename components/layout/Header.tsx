"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/capaian", label: "Capaian" },
  { href: "/relawan-bongsor", label: "Bongsor" },
  { href: "/program", label: "Program" },
  { href: "/kabar", label: "Kabar" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 text-slate-900 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-xs font-bold text-white">BM</span>
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-tight">BANI MANTAP</span>
            <span className="block text-[11px] text-slate-500">Dapil 5 · Bandung</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex">
          {nav.map((n) => {
            const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer",
                  active ? "bg-slate-100 text-slate-900" : "text-slate-500 hover:text-slate-900"
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/aspirasi" className="hidden md:block">
          <Button size="sm" className="rounded-full px-4 cursor-pointer">
            Aspirasi
          </Button>
        </Link>
      </div>
    </header>
  );
}
