"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MessageSquarePlus, PhoneCall, Menu, X, Shield, Building } from "lucide-react";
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
    <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-white/95 text-slate-900 backdrop-blur-md transition-all shadow-2xs">
      {/* Top Institutional Line */}
      <div className="hidden sm:block bg-[#022C22] text-white py-1 text-[11px] font-medium border-b border-emerald-950">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-emerald-200/90">
            <Building className="w-3 h-3 text-amber-400" />
            <span>Portal Resmi Pengabdian Konstituen · Fraksi PKB DPRD Kota Bandung</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <span>Dapil 5: Bojongloa Kaler · Astana Anyar · Regol</span>
            <span className="text-amber-400 font-bold">Hotline 24 Jam: 0812-3456-7890</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Emblem */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 border border-amber-400/40 text-xs font-black text-amber-300 shadow-xs group-hover:scale-102 transition-transform">
            BM
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-lg font-bold tracking-tight text-slate-900 group-hover:text-emerald-850 transition-colors">
              BANI MANTAP
            </span>
            <span className="block text-[10px] font-bold text-emerald-800 uppercase tracking-widest">
              Dapil 5 · Kota Bandung
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:gap-2 md:flex" aria-label="Navigasi Utama">
          {nav.map((n) => {
            const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer rounded-lg",
                  active
                    ? "bg-emerald-50 text-emerald-900 font-bold border border-emerald-200/80"
                    : "text-slate-600 hover:text-slate-900 hover:bg-stone-100"
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://wa.me/6281234567890?text=Halo%20Relawan%20Bongsor%20BANI%20MANTAP,%20saya%20membutuhkan%20informasi/bantuan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hotline Darurat Ambulans WhatsApp"
            className="flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-300 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-emerald-700" />
            <span>Hotline Bongsor</span>
          </a>
          <Link href="/aspirasi">
            <Button size="sm" className="rounded-lg bg-emerald-850 hover:bg-emerald-800 text-white font-bold shadow-xs px-4 gap-1.5 cursor-pointer text-xs">
              <MessageSquarePlus className="w-3.5 h-3.5 text-amber-300" />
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
        <div className="md:hidden border-b border-stone-200 bg-white px-4 py-4 space-y-2 shadow-lg animate-in slide-in-from-top-2 duration-200">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-800"
            >
              {n.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
            <a
              href="https://wa.me/6281234567890?text=Halo%20Relawan%20Bongsor%20BANI%20MANTAP,%20saya%20membutuhkan%20informasi/bantuan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-bold text-emerald-900 bg-emerald-50 border border-emerald-200"
            >
              <PhoneCall className="w-4 h-4 text-emerald-700" />
              <span>Hotline Bongsor 24 Jam</span>
            </a>
            <Link href="/aspirasi" onClick={() => setMobileOpen(false)}>
              <Button className="w-full rounded-lg bg-emerald-850 hover:bg-emerald-800 text-white font-bold">
                Lapor Aspirasi Warga
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
