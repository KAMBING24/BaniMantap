"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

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
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-40 w-full border-b border-stone-200/70 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <motion.div whileHover={{ scale: 1.05, rotate: 2 }} className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 to-teal-600 text-white font-bold text-sm shadow-md">
            BM
          </motion.div>
          <div>
            <div className="font-bold tracking-tight text-zinc-900 leading-none">BANI MANTAP</div>
            <div className="text-xs text-stone-500">Baraya Soni Mantap • Dapil 5</div>
          </div>
        </Link>
        <nav className="hidden gap-1 lg:flex">
          {nav.map((n, i) => (
            <motion.div key={n.href} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
              <Link href={n.href} className="rounded-full px-3.5 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-zinc-900">
                {n.label}
              </Link>
            </motion.div>
          ))}
        </nav>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="hidden lg:block">
          <Link href="/aspirasi">
            <Button variant="secondary" className="rounded-full shadow-sm">Lapor Aspirasi</Button>
          </Link>
        </motion.div>
      </div>
    </motion.header>
  );
}
