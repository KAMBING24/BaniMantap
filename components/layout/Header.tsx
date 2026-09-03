"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PhoneCall, Menu, X, MessageSquarePlus } from "lucide-react";
import { useState } from "react";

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
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-white/95 backdrop-blur-md transition-all">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Clean Minimalist Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-800 text-[11px] font-black text-white shadow-xs group-hover:bg-emerald-700 transition-colors">
            BM
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-slate-900 group-hover:text-emerald-800 transition-colors">
              BANI MANTAP
            </span>
            <span className="block text-[10px] font-medium text-slate-500">
              Dapil 5 · Kota Bandung
            </span>
          </div>
        </Link>

        {/* Clean Center Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi Utama">
          {nav.map((n) => {
            const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "px-3 py-1.5 text-xs font-semibold transition-colors rounded-lg",
                  active
                    ? "text-emerald-800 bg-emerald-50/80 font-bold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-stone-50"
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        {/* Clean Right Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-emerald-800 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-emerald-700" />
            <span>Hotline Bongsor</span>
          </a>
          <Link href="/aspirasi">
            <Button size="sm" className="rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white font-semibold text-xs px-3.5 py-1.5 h-8 gap-1.5 cursor-pointer shadow-xs">
              <MessageSquarePlus className="w-3 h-3 text-amber-300" />
              <span>Aspirasi</span>
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Buka navigasi menu"
          className="p-2 rounded-lg text-slate-700 hover:bg-stone-100 md:hidden"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-stone-200 bg-white px-4 py-3 space-y-1 shadow-md animate-in slide-in-from-top-1 duration-150">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-medium text-slate-800 hover:bg-emerald-50 hover:text-emerald-800"
            >
              {n.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-stone-100 flex flex-col gap-2">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 rounded-lg"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Hotline Bongsor</span>
            </a>
            <Link href="/aspirasi" onClick={() => setMobileOpen(false)}>
              <Button className="w-full rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white font-semibold text-xs h-9">
                Aspirasi Warga
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
