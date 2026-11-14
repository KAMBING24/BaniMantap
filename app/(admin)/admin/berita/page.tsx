import { prisma } from "@/lib/prisma";
import { sesiAdmin } from "@/auth";
import { PERAN_KELOLA_BERITA } from "@/lib/aspirasi-admin";
import { TombolSembunyi } from "@/components/admin/TombolSembunyi";
import type { BeritaItem } from "@/lib/berita";

export const dynamic = "force-dynamic";

export default async function KelolaBerita() {
  if (!(await sesiAdmin(PERAN_KELOLA_BERITA))) return <p className="text-red-600">Akun Anda tidak punya izin mengelola berita.</p>;
  const rows = await prisma.berita.findMany({ orderBy: { tanggal: "desc" } });
  const tersembunyi = rows.filter((r) => r.disembunyikan).length;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">Berita &amp; Dokumentasi</h1>
        <p className="text-sm text-stone-600">
          {rows.length} berita dari pipeline otomatis (Koran Mandala, DPRD, Google News, Instagram) · {tersembunyi} disembunyikan.
          Isi berita diperbarui otomatis; di sini Anda bisa menyembunyikan berita yang tidak layak tampil.
        </p>
      </div>
      {/* HP: daftar kartu, tombol Sembunyikan/Tampilkan mudah diketuk */}
      <ul className="space-y-2 md:hidden">
        {rows.map((r) => {
          const b = r.data as unknown as BeritaItem;
          const link = b.media_url || b.instagram_url;
          return (
            <li key={r.id} className={`rounded-xl border bg-white p-4 ${r.disembunyikan ? "bg-stone-50 text-stone-400" : ""}`}>
              <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                <span>{b.tanggal} · {b.source || (b.type === "reel" ? "Instagram" : "-")}</span>
                <span className="shrink-0 font-semibold">{r.disembunyikan ? "Disembunyikan" : "Tampil"}</span>
              </div>
              <div className="mt-1 text-sm font-medium">
                {link ? <a href={link} target="_blank" rel="noopener noreferrer" className="underline">{b.judul}</a> : b.judul}
              </div>
              <div className="mt-3"><TombolSembunyi id={r.id} disembunyikan={r.disembunyikan} /></div>
            </li>
          );
        })}
        {!rows.length && <li className="rounded-xl border bg-white p-6 text-center text-sm text-stone-500">Belum ada berita. Jalankan sinkron berita di PC (push_ke_web.py).</li>}
      </ul>
      <div className="hidden overflow-x-auto rounded-xl border bg-white md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-stone-50 text-xs uppercase text-stone-500">
            <tr><th className="p-3">Tanggal</th><th className="p-3">Judul</th><th className="p-3">Sumber</th><th className="p-3">Status</th><th className="p-3"></th></tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const b = r.data as unknown as BeritaItem;
              const link = b.media_url || b.instagram_url;
              return (
                <tr key={r.id} className={`border-b last:border-0 ${r.disembunyikan ? "bg-stone-50 text-stone-400" : ""}`}>
                  <td className="whitespace-nowrap p-3">{b.tanggal}</td>
                  <td className="p-3">{link ? <a href={link} target="_blank" rel="noopener noreferrer" className="underline">{b.judul}</a> : b.judul}</td>
                  <td className="p-3">{b.source || (b.type === "reel" ? "Instagram" : "-")}</td>
                  <td className="p-3">{r.disembunyikan ? "Disembunyikan" : "Tampil"}</td>
                  <td className="p-3 text-right"><TombolSembunyi id={r.id} disembunyikan={r.disembunyikan} /></td>
                </tr>
              );
            })}
            {!rows.length && <tr><td colSpan={5} className="p-6 text-center text-stone-500">Belum ada berita. Jalankan sinkron berita di PC (push_ke_web.py).</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
