"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MessageSquarePlus, PhoneCall, Menu, X } from "lucide-react";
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
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 text-slate-900 backdrop-blur-xl transition-all">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-xs font-black text-white shadow-sm ring-1 ring-emerald-500/30 group-hover:scale-105 transition-transform">
            BM
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-slate-900 group-hover:text-emerald-800 transition-colors">
              BANI MANTAP
            </span>
            <span className="block text-[11px] font-medium text-emerald-700">
              Dapil 5 · Kota Bandung
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi Utama">
          {nav.map((n) => {
            const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all cursor-pointer",
                  active
                    ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-600/20"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href="https://wa.me/6281234567890?text=Halo%20Relawan%20Bongsor%20BANI%20MANTAP,%20saya%20membutuhkan%20informasi/bantuan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hotline Darurat Ambulans WhatsApp"
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
            <span>Hotline Bongsor</span>
          </a>
          <Link href="/aspirasi">
            <Button size="sm" className="rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-semibold shadow-sm px-4 gap-1.5 cursor-pointer">
              <MessageSquarePlus className="w-3.5 h-3.5" />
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
          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 md:hidden"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg animate-in slide-in-from-top-2 duration-200">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700"
            >
              {n.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <a
              href="https://wa.me/6281234567890?text=Halo%20Relawan%20Bongsor%20BANI%20MANTAP,%20saya%20membutuhkan%20informasi/bantuan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Hotline Ambulans 24 Jam</span>
            </a>
            <Link href="/aspirasi" onClick={() => setMobileOpen(false)}>
              <Button className="w-full rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-semibold">
                Lapor Aspirasi
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
