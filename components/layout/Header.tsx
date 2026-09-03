"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PhoneCall, Menu, X, MessageSquarePlus, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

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

  // Close mobile menu on route change or ESC key
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-white/95 backdrop-blur-md transition-all">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Brand Logo & Title */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0 min-h-[44px]">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-800 text-[11px] font-black text-white shadow-xs group-hover:bg-emerald-700 transition-colors">
              BM
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight text-slate-900 group-hover:text-emerald-850 transition-colors">
                BANI MANTAP
              </span>
              <span className="block text-[10px] font-medium text-slate-500">
                Dapil 5 · Kota Bandung
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi Utama">
            {nav.map((n) => {
              const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={cn(
                    "px-3.5 py-2 text-xs font-semibold transition-all rounded-lg min-h-[40px] flex items-center",
                    active
                      ? "text-emerald-800 bg-emerald-50/80 font-bold border border-emerald-200/60"
                      : "text-slate-600 hover:text-slate-900 hover:bg-stone-100/70"
                  )}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden items-center gap-2.5 md:flex">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-emerald-800 hover:bg-stone-50 rounded-lg transition-colors min-h-[40px]"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-700" />
              <span>Hotline Bongsor</span>
            </a>
            <Link href="/aspirasi">
              <Button size="sm" className="rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs px-4 h-9 gap-1.5 cursor-pointer shadow-xs">
                <MessageSquarePlus className="w-3.5 h-3.5 text-amber-300" />
                <span>Aspirasi</span>
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburger Button (44x44px touch target) */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Tutup navigasi menu" : "Buka navigasi menu"}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-stone-200 text-slate-700 hover:bg-stone-100 active:bg-stone-200 md:hidden transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 top-16 z-40 bg-slate-950/40 backdrop-blur-xs md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div 
            className="bg-white border-b border-stone-200 px-4 py-5 shadow-2xl space-y-4 animate-in slide-in-from-top-3 duration-200 max-h-[calc(100vh-4rem)] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1">
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Menu Utama
              </p>
              {nav.map((n) => {
                const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between min-h-[48px] px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all",
                      active
                        ? "bg-emerald-50 text-emerald-900 font-bold border border-emerald-200/60"
                        : "text-slate-700 hover:bg-stone-50 active:bg-stone-100"
                    )}
                  >
                    <span>{n.label}</span>
                    <ChevronRight className={cn("w-4 h-4", active ? "text-emerald-700" : "text-slate-300")} />
                  </Link>
                );
              })}
            </div>

            {/* Mobile Actions Drawer */}
            <div className="pt-3 border-t border-stone-100 flex flex-col gap-2.5">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-xl text-xs font-bold text-emerald-900 bg-emerald-50 border border-emerald-200/80 active:bg-emerald-100 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-emerald-700" />
                <span>Hotline Bongsor (Ambulans 24 Jam)</span>
              </a>
              <Link href="/aspirasi" onClick={() => setMobileOpen(false)}>
                <Button className="w-full min-h-[48px] rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm gap-2">
                  <MessageSquarePlus className="w-4 h-4 text-amber-300" />
                  <span>Aspirasi Warga Ber-Tiket</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
