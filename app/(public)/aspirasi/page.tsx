import { AspirasiForm } from "@/components/forms/AspirasiForm";
export default function AspirasiPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 lg:px-8">
      <h1 className="text-3xl font-bold text-zinc-900">Aspirasi Warga</h1>
      <p className="mt-2 text-sm text-stone-600">Kategori: Kesehatan/BPJS, Pendidikan, RUTILAHU, Umum. Dapat tracking ID BANI-xxx, status: Masuk → Diproses → Diteruskan ke Dinas → Selesai.</p>
      <div className="mt-6"><AspirasiForm /></div>
    </div>
  );
}
