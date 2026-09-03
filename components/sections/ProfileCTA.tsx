import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { MessageSquarePlus, PhoneCall, Building, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProfileCTA() {
  return (
    <section className="py-16 bg-white">
      <Container>
        <div className="rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-950 to-slate-950 p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 border border-emerald-500/20">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 border border-amber-400/30 px-3 py-1 text-xs font-bold text-amber-300">
              <Building className="w-3.5 h-3.5" />
              <span>Rumah Aspirasi BANI MANTAP</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Sampaikan Gagasan & Aspirasi Langsung ke Dewan
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Pintu Rumah Aspirasi terbuka bagi seluruh warga Dapil 5 Kota Bandung. Kirimkan laporan masalah lingkungan, permohonan beasiswa, atau undangan audiensi komunitas.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 shrink-0 w-full sm:w-auto">
            <Link href="/aspirasi" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-7 shadow-lg shadow-amber-500/20 gap-2 cursor-pointer">
                <span>Lapor Aspirasi Warga</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a
              href="https://wa.me/6281234567890?text=Halo%20Rumah%20Aspirasi%20H.%20Soni%20Daniswara,%20saya%20ingin%20berkonsultasi"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full border-white/20 bg-white/5 hover:bg-white/15 text-white font-semibold px-6 gap-2 cursor-pointer">
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Tim</span>
              </Button>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
