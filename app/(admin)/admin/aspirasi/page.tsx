import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { sesiAdmin } from "@/auth";
import { KATEGORI_ASPIRASI, STATUS_ASPIRASI } from "@/lib/aspirasi-opsi";
import { PERAN_LIHAT_ASPIRASI, whereAspirasi } from "@/lib/aspirasi-admin";

export const dynamic = "force-dynamic";
const PER_HALAMAN = 25;

type SP = Promise<{ status?: string; kategori?: string; q?: string; hal?: string }>;

export default async function KotakMasukAspirasi({ searchParams }: { searchParams: SP }) {
  const admin = await sesiAdmin(PERAN_LIHAT_ASPIRASI);
  if (!admin) return <p className="text-red-600">Akun Anda tidak punya izin melihat aspirasi.</p>;

  const sp = await searchParams;
  const hal = Math.max(1, parseInt(sp.hal || "1", 10) || 1);
  const where = whereAspirasi(sp);
  const [rows, total] = await Promise.all([
    prisma.aspirasi.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (hal - 1) * PER_HALAMAN,
      take: PER_HALAMAN,
      select: { id: true, trackingId: true, createdAt: true, nama: true, kecamatan: true, kelurahan: true, kategori: true, status: true },
    }),
    prisma.aspirasi.count({ where }),
  ]);
  const qs = (extra: Record<string, string>) =>
    new URLSearchParams(Object.fromEntries(Object.entries({ ...sp, ...extra }).filter(([, v]) => v)) as Record<string, string>).toString();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">Kotak Masuk Aspirasi</h1>
          <p className="text-sm text-stone-600">{total} aspirasi sesuai filter</p>
        </div>
        <div className="flex gap-2 text-sm">
          <a href={`/api/admin/aspirasi/ekspor?${qs({ format: "json" })}`} className="rounded-lg border bg-white px-3 py-2 hover:bg-stone-100">Ekspor JSON</a>
          <a href={`/api/admin/aspirasi/ekspor?${qs({ format: "csv" })}`} className="rounded-lg border bg-white px-3 py-2 hover:bg-stone-100">Ekspor CSV (Excel)</a>
        </div>
      </div>

      <form className="flex flex-wrap gap-2 text-sm" method="get">
        <input name="q" defaultValue={sp.q} placeholder="Cari nama / nomor tiket / kelurahan / isi" className="min-w-64 flex-1 rounded-lg border px-3 py-2" />
        <select name="status" defaultValue={sp.status || ""} className="rounded-lg border px-3 py-2">
          <option value="">Semua status</option>
          {STATUS_ASPIRASI.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select name="kategori" defaultValue={sp.kategori || ""} className="rounded-lg border px-3 py-2">
          <option value="">Semua kategori</option>
          {KATEGORI_ASPIRASI.map((k) => <option key={k}>{k}</option>)}
        </select>
        <button className="rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white">Terapkan</button>
      </form>

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-stone-50 text-xs uppercase text-stone-500">
            <tr><th className="p-3">Tiket</th><th className="p-3">Masuk</th><th className="p-3">Nama</th><th className="p-3">Wilayah</th><th className="p-3">Kategori</th><th className="p-3">Status</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b last:border-0 hover:bg-stone-50">
                <td className="p-3 font-mono"><Link href={`/admin/aspirasi/${r.id}`} className="text-emerald-700 underline">{r.trackingId}</Link></td>
                <td className="whitespace-nowrap p-3">{r.createdAt.toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })}</td>
                <td className="p-3">{r.nama}</td>
                <td className="p-3">{[r.kelurahan, r.kecamatan].filter(Boolean).join(", ")}</td>
                <td className="p-3">{r.kategori}</td>
                <td className="p-3"><span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs font-semibold">{r.status}</span></td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={6} className="p-6 text-center text-stone-500">Belum ada aspirasi sesuai filter.</td></tr>}
          </tbody>
        </table>
      </div>

      {total > PER_HALAMAN && (
        <div className="flex gap-2 text-sm">
          {hal > 1 && <Link href={`?${qs({ hal: String(hal - 1) })}`} className="rounded-lg border bg-white px-3 py-1.5">← Sebelumnya</Link>}
          <span className="px-2 py-1.5">Halaman {hal} / {Math.ceil(total / PER_HALAMAN)}</span>
          {hal * PER_HALAMAN < total && <Link href={`?${qs({ hal: String(hal + 1) })}`} className="rounded-lg border bg-white px-3 py-1.5">Berikutnya →</Link>}
        </div>
      )}
    </div>
  );
}
