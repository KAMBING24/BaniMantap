"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU = [
  { href: "/admin", label: "Dasbor" },
  { href: "/admin/aspirasi", label: "Kotak Masuk Aspirasi" },
  { href: "/admin/berita", label: "Berita & Dokumentasi" },
  { href: "/admin/upload", label: "Upload Excel" },
];

const aktif = (path: string, href: string) => (href === "/admin" ? path === "/admin" : path === href || path.startsWith(href + "/"));

/**
 * Menu admin.
 * - "samping": sidebar di layar ≥768px.
 * - "strip": satu baris yang bisa digeser di bawah header (HP), supaya konten tetap selebar layar.
 */
export function MenuAdmin({ bentuk }: { bentuk: "samping" | "strip" }) {
  const path = usePathname() || "/admin";

  if (bentuk === "strip")
    return (
      <nav aria-label="Menu admin" className="flex gap-1 overflow-x-auto border-b bg-white px-3 py-2 md:hidden [scrollbar-width:none]">
        {MENU.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            aria-current={aktif(path, m.href) ? "page" : undefined}
            className={`flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-lg px-3 text-sm font-medium ${
              aktif(path, m.href) ? "bg-emerald-600 text-white" : "text-stone-700 active:bg-stone-100"
            }`}
          >
            {m.label}
          </Link>
        ))}
      </nav>
    );

  return (
    <nav aria-label="Menu admin" className="hidden w-56 shrink-0 space-y-1 border-r bg-white p-4 text-sm md:block">
      {MENU.map((m) => (
        <Link
          key={m.href}
          href={m.href}
          aria-current={aktif(path, m.href) ? "page" : undefined}
          className={`block rounded-lg px-3 py-2 ${aktif(path, m.href) ? "bg-emerald-50 font-semibold text-emerald-800" : "hover:bg-stone-100"}`}
        >
          {m.label}
        </Link>
      ))}
    </nav>
  );
}
