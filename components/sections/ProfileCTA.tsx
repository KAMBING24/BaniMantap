import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { MessageSquarePlus, PhoneCall, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProfileCTA() {
  return (
    <section className="py-16 sm:py-20 bg-[#FAF9F6] border-t border-stone-200">
      <Container>
        <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8 shadow-xs">
          <div className="space-y-2.5 sm:space-y-3 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-800">
              Rumah Aspirasi BANI MANTAP
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-slate-900 leading-snug">
              Sampaikan Gagasan & Aspirasi Langsung ke Dewan
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Pintu Rumah Aspirasi terbuka bagi seluruh warga Dapil 5 Kota Bandung. Kirimkan laporan masalah lingkungan, permohonan beasiswa, atau undangan audiensi komunitas.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
            <Link href="/aspirasi" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto min-h-[48px] rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold px-6 gap-2 cursor-pointer text-sm">
                <MessageSquarePlus className="w-4 h-4 text-amber-300" />
                <span>Lapor Aspirasi Warga</span>
              </Button>
            </Link>
            <a
              href="https://wa.me/6281234567890?text=Halo%20Rumah%20Aspirasi%20H.%20Soni%20Daniswara,%20saya%20ingin%20berkonsultasi"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button size="lg" variant="outline" className="w-full sm:w-auto min-h-[48px] rounded-xl border-stone-200 text-slate-700 font-semibold px-6 gap-2 cursor-pointer hover:bg-stone-50 text-sm">
                <PhoneCall className="w-4 h-4 text-emerald-700" />
                <span>WhatsApp Tim</span>
              </Button>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
