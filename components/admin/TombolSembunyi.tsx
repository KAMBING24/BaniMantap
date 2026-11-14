"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function TombolSembunyi({ id, disembunyikan }: { id: string; disembunyikan: boolean }) {
  const router = useRouter();
  const [proses, setProses] = useState(false);
  return (
    <button
      disabled={proses}
      onClick={async () => {
        setProses(true);
        const r = await fetch(`/api/admin/berita/${encodeURIComponent(id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ disembunyikan: !disembunyikan }),
        });
        setProses(false);
        if (r.ok) router.refresh();
        else alert("Gagal mengubah. Coba lagi.");
      }}
      className={`min-h-11 rounded-lg px-4 text-sm font-semibold md:min-h-0 md:px-3 md:py-1.5 md:text-xs ${disembunyikan ? "bg-emerald-600 text-white" : "border hover:bg-stone-100"}`}
    >
      {proses ? "..." : disembunyikan ? "Tampilkan" : "Sembunyikan"}
    </button>
  );
}
