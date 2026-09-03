"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Phone, Ambulance, Clock } from "lucide-react";

export function EmergencyBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-16 bg-[#022C22] text-white border-t border-emerald-900/80">
      <Container>
        <div className="rounded-2xl bg-gradient-to-r from-[#064E3B] to-[#043d2e] p-8 sm:p-10 shadow-lg border border-emerald-700/30 flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex items-center gap-5">
            <div className="p-4 rounded-xl bg-black/30 border border-white/10 text-amber-400 shrink-0">
              <Ambulance className="w-8 h-8" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 uppercase tracking-widest mb-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Pelayanan Gratis Tanpa Pungutan Biaya</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                Butuh Ambulans atau Pendampingan Medis?
              </h3>
              <p className="mt-1.5 text-sm text-emerald-100/90 max-w-xl font-normal leading-relaxed">
                Relawan Bongsor siaga membantu pengantaran pasien darurat di wilayah Bojongloa Kaler, Astana Anyar, Regol, dan sekitarnya 24 jam sehari.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/6281234567890?text=Halo%20Relawan%20Bongsor%20BANI%20MANTAP,%20saya%20butuh%20layanan%20ambulans%20darurat"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-md transition-transform active:scale-95 cursor-pointer"
          >
            <Phone className="w-4 h-4 text-slate-950" />
            <span>Hubungi Hotline 24 Jam</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
