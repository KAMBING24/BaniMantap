"use client";
export function CapaianChart({ data }: { data: { byKecamatan: Record<string, number>; byGender: { L: number; P: number } } }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-stone-200 bg-white p-6">
        <div className="font-semibold text-zinc-900">Sebaran per Kecamatan</div>
        <div className="mt-4 space-y-2">
          {Object.entries(data.byKecamatan).map(([k, v]) => (
            <div key={k} className="flex items-center justify-between text-sm">
              <span className="text-stone-600">{k}</span>
              <span className="font-semibold text-zinc-900">{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-stone-200 bg-white p-6">
        <div className="font-semibold text-zinc-900">Gender</div>
        <div className="mt-4 flex gap-4">
          <div className="flex-1 rounded-lg bg-sky-50 p-4 text-center"><div className="text-2xl font-bold text-sky-700">{data.byGender.L}</div><div className="text-xs text-stone-500">Laki-laki</div></div>
          <div className="flex-1 rounded-lg bg-rose-50 p-4 text-center"><div className="text-2xl font-bold text-rose-700">{data.byGender.P}</div><div className="text-xs text-stone-500">Perempuan</div></div>
        </div>
      </div>
    </div>
  );
}
