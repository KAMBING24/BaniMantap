import { CekPIPForm } from "@/components/forms/CekPIPForm";
import { Container } from "@/components/layout/Container";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CekPIPPage() {
  return (
    <div className="py-12 lg:py-16 bg-slate-50 min-h-screen">
      <Container className="max-w-2xl">
        <Link
          href="/capaian"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-700 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Ringkasan Capaian</span>
        </Link>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Pusat Layanan Verifikasi Mandiri</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Pengecekan Status Penerima SK
          </h1>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Periksa apakah nama Anda, anak, atau keluarga tercatat dalam Surat Keputusan (SK) resmi penerima beasiswa PIP, KIP Kuliah, atau program advokasi dewan H. Soni Daniswara.
          </p>
        </div>

        <CekPIPForm />
      </Container>
    </div>
  );
}
