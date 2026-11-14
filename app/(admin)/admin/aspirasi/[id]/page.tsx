import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { sesiAdmin } from "@/auth";
import { PERAN_LIHAT_ASPIRASI, PERAN_UBAH_ASPIRASI, bukaKontak, waInternasional } from "@/lib/aspirasi-admin";
import { FormStatus } from "@/components/admin/FormStatus";

export const dynamic = "force-dynamic";

type Riwayat = { status: string; at: string; oleh: string; catatan?: string };

export default async function DetailAspirasi({ params }: { params: Promise<{ id: string }> }) {
  const admin = await sesiAdmin(PERAN_LIHAT_ASPIRASI);
  if (!admin) return <p className="text-red-600">Akun Anda tidak punya izin melihat aspirasi.</p>;
  const { id } = await params;
  const a = await prisma.aspirasi.findUnique({ where: { id } });
  if (!a) notFound();

  const kontak = bukaKontak(a.kontak);
  const riwayat = (Array.isArray(a.riwayat) ? a.riwayat : []) as Riwayat[];

  return (
    <div className="max-w-3xl space-y-5">
      <Link href="/admin/aspirasi" className="text-sm text-emerald-700 underline">← Kembali ke kotak masuk</Link>
      <div className="rounded-xl border bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="font-mono text-lg font-bold">{a.trackingId}</h1>
          <span className="rounded-full bg-stone-100 px-3 py-1 text-sm font-semibold">{a.status}</span>
        </div>
        <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
          <div><dt className="text-stone-500">Nama</dt><dd className="font-medium">{a.nama}</dd></div>
          <div>
            <dt className="text-stone-500">WhatsApp</dt>
            <dd className="font-medium">
              {kontak}{" "}
              {/^\d/.test(kontak) && (
                <a className="mt-1 inline-flex min-h-11 items-center rounded-lg border border-emerald-600 px-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 sm:mt-0 sm:min-h-0 sm:border-0 sm:px-0 sm:font-medium sm:underline sm:hover:bg-transparent" href={`https://wa.me/${waInternasional(kontak)}`} target="_blank" rel="noopener noreferrer">
                  hubungi via WhatsApp
                </a>
              )}
            </dd>
          </div>
          <div><dt className="text-stone-500">Wilayah</dt><dd>{[a.kelurahan, a.kecamatan].filter(Boolean).join(", ") || "-"}</dd></div>
          <div><dt className="text-stone-500">Kategori</dt><dd>{a.kategori}</dd></div>
          <div><dt className="text-stone-500">Masuk</dt><dd>{a.createdAt.toLocaleString("id-ID", { dateStyle: "full", timeStyle: "short" })}</dd></div>
        </dl>
        <div className="mt-4">
          <div className="text-sm text-stone-500">Isi aspirasi</div>
          <p className="mt-1 whitespace-pre-line rounded-lg bg-stone-50 p-3 text-sm">{a.pesan}</p>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-5">
        <h2 className="mb-3 font-semibold">Tindak lanjut</h2>
        <FormStatus id={a.id} status={a.status} catatan={a.catatanAdmin} bolehUbah={PERAN_UBAH_ASPIRASI.includes(admin.role)} />
      </div>

      <div className="rounded-xl border bg-white p-5">
        <h2 className="mb-3 font-semibold">Riwayat</h2>
        <ol className="space-y-2 text-sm">
          {riwayat.map((r, i) => (
            <li key={i} className="border-l-2 border-emerald-500 pl-3">
              <span className="font-semibold">{r.status}</span> · {new Date(r.at).toLocaleString("id-ID")} · oleh {r.oleh}
              {r.catatan && <div className="text-stone-600">{r.catatan}</div>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
