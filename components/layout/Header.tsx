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
  const onHome = pathname === "/";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors",
        onHome
          ? "border-white/10 bg-stone-950/80 text-white backdrop-blur-xl"
          : "border-stone-200/80 bg-white/90 text-zinc-900 backdrop-blur-xl"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold",
              onHome ? "bg-emerald-500 text-white" : "bg-emerald-700 text-white"
            )}
          >
            BM
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-tight">BANI MANTAP</span>
            <span className={cn("block text-[11px]", onHome ? "text-white/50" : "text-stone-500")}>
              Dapil 5 · Bandung
            </span>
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
                  "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                  onHome
                    ? active
                      ? "bg-white/10 text-white"
                      : "text-white/60 hover:text-white"
                    : active
                      ? "bg-stone-100 text-zinc-900"
                      : "text-stone-500 hover:text-zinc-900"
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/aspirasi" className="hidden md:block">
          <Button
            variant={onHome ? "secondary" : "default"}
            size="sm"
            className="rounded-full px-4"
          >
            Aspirasi
          </Button>
        </Link>
      </div>
    </header>
  );
}
