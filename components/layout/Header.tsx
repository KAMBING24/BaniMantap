import Link from "next/link";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/capaian", label: "Capaian" },
  { href: "/relawan-bongsor", label: "Relawan Bongsor" },
  { href: "/program", label: "Program" },
  { href: "/aspirasi", label: "Aspirasi" },
  { href: "/kabar", label: "Kabar" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-700 text-white font-bold text-sm">BM</div>
          <div>
            <div className="font-bold text-zinc-900 leading-none">BANI MANTAP</div>
            <div className="text-xs text-stone-500">Baraya Soni Mantap • Dapil 5</div>
          </div>
        </Link>
        <nav className="hidden gap-1 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 hover:text-zinc-900">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/aspirasi" className="hidden lg:block">
          <Button variant="secondary">Lapor Aspirasi</Button>
        </Link>
      </div>
    </header>
  );
}
