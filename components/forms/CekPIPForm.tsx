"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, User, School, ShieldCheck, CheckCircle2, AlertCircle, Phone, MessageSquarePlus, Sparkles } from "lucide-react";

export function CekPIPForm() {
  const [nama, setNama] = useState("");
  const [sekolah, setSekolah] = useState("");
  const [result, setResult] = useState<{ found: boolean; program?: string; skNomor?: string; nama?: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!nama.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const r = await fetch("/api/cek-pip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama: nama.trim(), sekolah: sekolah.trim() }),
      });
      const data = await r.json();
      setResult(data);
    } catch {
      setResult({ found: false });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="space-y-4">
          <div>
            <label htmlFor="nama" className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-emerald-600" />
              <span>Nama Lengkap Siswa / Penerima</span>
            </label>
            <div className="relative mt-1.5">
              <Input
                id="nama"
                aria-describedby="nama-help"
                placeholder="Masukkan nama lengkap sesuai SK (contoh: Siti Aminah)"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
                className="h-12 rounded-2xl border-slate-200 bg-slate-50/60 pl-4 text-sm font-medium focus:bg-white focus:border-emerald-500"
              />
            </div>
            <p id="nama-help" className="mt-1 text-[11px] text-slate-400">
              *Pencarian aman berbasis hash terenkripsi. Tidak menampilkan NIK publik.
            </p>
          </div>

          <div>
            <label htmlFor="sekolah" className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <School className="w-3.5 h-3.5 text-amber-600" />
              <span>Asal Sekolah / Lembaga (Opsional)</span>
            </label>
            <div className="relative mt-1.5">
              <Input
                id="sekolah"
                placeholder="SD / SMP / SMA / SMK (opsional)"
                value={sekolah}
                onChange={(e) => setSekolah(e.target.value)}
                className="h-12 rounded-2xl border-slate-200 bg-slate-50/60 pl-4 text-sm font-medium focus:bg-white focus:border-emerald-500"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-sm shadow-md cursor-pointer transition-transform active:scale-[0.99]"
          >
            {loading ? "Mengecek Database SK…" : "Periksa Status Sekarang"}
          </Button>
        </div>

        {result && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-6 rounded-2xl p-5 border transition-all ${
              result.found
                ? "bg-emerald-50/80 text-emerald-950 border-emerald-200"
                : "bg-amber-50/80 text-amber-950 border-amber-200"
            }`}
          >
            {result.found ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>DATA DITEMUKAN & TERDAFTAR RESMI</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-emerald-200/80 space-y-1 text-xs">
                  <p className="font-bold text-slate-900 text-sm">Program: {result.program ?? "Beasiswa PIP Sekolah"}</p>
                  <p className="text-slate-600">Nomor SK / Verifikasi: <span className="font-semibold text-emerald-800">{result.skNomor || "SK-DAPIL5-AKTIF"}</span></p>
                  <p className="text-slate-500 text-[11px] pt-1">Status: Terverifikasi dalam bank data Dewan H. Soni Daniswara.</p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
                  <a
                    href="https://wa.me/6281234567890?text=Halo%20Tim%20Bongsor,%20nama%20saya%20terdaftar%20SK%20PIP%20dan%20ingin%20konfirmasi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-emerald-800 bg-emerald-100/80 px-3.5 py-1.5 rounded-lg hover:bg-emerald-200 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Konfirmasi ke Hotline Bongsor</span>
                  </a>
                  <a
                    href="/aspirasi"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-emerald-700"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5" />
                    <span>Kirim Aspirasi</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                  <AlertCircle className="w-5 h-5" />
                  <span>NAMA BELUM TERDAFTAR DI DATABASE SK</span>
                </div>
                <p className="text-xs text-amber-900/90 leading-relaxed">
                  Periksa kembali penulisan ejaan nama lengkap (tanpa singkatan atau gelar). Jika Anda berdomisili di Dapil 5 dan membutuhkan advokasi beasiswa/bantuan, Anda dapat mengajukan permohonan langsung melalui Rumah Aspirasi.
                </p>
                <div className="pt-1">
                  <a
                    href="/aspirasi"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2 text-xs font-bold shadow-sm transition-colors"
                  >
                    <span>Ajukan Permohonan Bantuan Sekarang →</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </form>

      {/* Security & Privacy Notice */}
      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-center gap-3 text-xs text-slate-500">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
        <p>
          Sistem ini hanya memverifikasi kecocokan nama dengan daftar SK penerima program dewan. Data identitas sensitif (NIK, Alamat Rumah Lengkap) tidak ditampilkan ke publik untuk menjaga privasi konstituen.
        </p>
      </div>
    </div>
  );
}
