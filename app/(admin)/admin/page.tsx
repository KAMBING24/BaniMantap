import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { sesiAdmin } from "@/auth";
import { STATUS_ASPIRASI } from "@/lib/aspirasi-opsi";

export const dynamic = "force-dynamic";

export default async function Dasbor() {
  const admin = await sesiAdmin();
  const [perStatus, totalBantuan] = await Promise.all([
    prisma.aspirasi.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.dataBantuan.count(),
  ]);
  const jumlah = Object.fromEntries(perStatus.map((s) => [s.status, s._count._all]));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Selamat datang, {admin?.name}</h1>
        <p className="text-sm text-stone-600">Ringkasan aspirasi warga &amp; data bantuan.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {STATUS_ASPIRASI.map((s) => (
          <Link key={s} href={`/admin/aspirasi?status=${encodeURIComponent(s)}`} className="rounded-xl border bg-white p-4 hover:border-emerald-500">
            <div className="text-xs text-stone-500">{s}</div>
            <div className="text-2xl font-bold">{jumlah[s] || 0}</div>
          </Link>
        ))}
      </div>
      <div className="rounded-xl border bg-white p-4 text-sm">
        Data penerima untuk Cek NIK: <strong>{totalBantuan.toLocaleString("id-ID")}</strong> data
        <span className="text-stone-500"> (diperbarui lewat <code>npm run db:import</code>)</span>
      </div>
    </div>
  );
}
