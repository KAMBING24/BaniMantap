"use client";

import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export function TombolKeluar() {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        // Tanpa redirect bawaan (yang memakai NEXTAUTH_URL); arahkan sendiri di host yang sedang dipakai
        await signOut({ redirect: false });
        router.replace("/admin/login");
        router.refresh();
      }}
      className="min-h-11 shrink-0 rounded-lg border px-4 text-sm hover:bg-stone-100 sm:min-h-0 sm:px-3 sm:py-1.5"
    >
      Keluar
    </button>
  );
}
