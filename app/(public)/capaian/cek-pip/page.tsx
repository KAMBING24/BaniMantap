import { CekPIPForm } from "@/components/forms/CekPIPForm";
export default function CekPIPPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 lg:px-8">
      <h1 className="text-3xl font-bold text-zinc-900">Cek PIP / KIP Kuliah</h1>
      <p className="mt-2 text-sm text-stone-600">Masukkan nama sesuai SK. Data dicek via hash — tidak expose NIK orang lain. Rate limit 5x/menit.</p>
      <div className="mt-6"><CekPIPForm /></div>
    </div>
  );
}
