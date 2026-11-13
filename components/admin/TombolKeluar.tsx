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
      className="rounded-lg border px-3 py-1.5 text-sm hover:bg-stone-100"
    >
      Keluar
    </button>
  );
}
