"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Phone, Ambulance, Clock } from "lucide-react";

export function EmergencyBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-12 sm:py-16 bg-[#022C22] text-white border-t border-emerald-900/80">
      <Container>
        <div className="rounded-2xl bg-gradient-to-r from-[#064E3B] to-[#043d2e] p-6 sm:p-10 shadow-lg border border-emerald-700/30 flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
            <div className="p-3.5 sm:p-4 rounded-xl bg-black/30 border border-white/10 text-amber-400 shrink-0">
              <Ambulance className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 uppercase tracking-widest mb-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Pelayanan Gratis Tanpa Pungutan Biaya</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-normal text-white">
                Butuh Ambulans atau Pendampingan Medis?
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-emerald-100/90 max-w-xl font-normal leading-relaxed">
                Relawan Bongsor siaga membantu pengantaran pasien darurat di wilayah Bojongloa Kaler, Astana Anyar, Regol, dan sekitarnya 24 jam sehari.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/6281234567890?text=Halo%20Relawan%20Bongsor%20BANI%20MANTAP,%20saya%20butuh%20layanan%20ambulans%20darurat"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-amber-500 hover:bg-amber-400 px-6 py-3.5 text-xs sm:text-sm font-bold text-slate-950 shadow-md transition-transform active:scale-95 cursor-pointer text-center"
          >
            <Phone className="w-4 h-4 text-slate-950 shrink-0" />
            <span>Hubungi Hotline 24 Jam</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
