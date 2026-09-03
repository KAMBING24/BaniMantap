"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Phone, Ambulance } from "lucide-react";

export function EmergencyBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-12 bg-slate-900 text-white overflow-hidden">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-gradient-to-r from-emerald-800 to-teal-900 p-8 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
        >
          {/* Subtle Ambient Pulse */}
          <div className="pointer-events-none absolute -left-10 -bottom-10 h-48 w-48 rounded-full bg-amber-400/10 blur-2xl" />

          <div className="flex items-center gap-4 relative z-10">
            <motion.div
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.06, 1] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
              className="p-4 rounded-2xl bg-white/10 backdrop-blur-md text-amber-400 shrink-0 border border-white/10"
            >
              <Ambulance className="w-8 h-8" />
            </motion.div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Butuh Ambulans atau Pendampingan Medis?
              </h3>
              <p className="mt-1 text-sm text-emerald-100 max-w-xl">
                Relawan Bongsor siaga membantu pengantaran pasien darurat di wilayah Dapil 5 dan sekitarnya tanpa biaya sepeser pun.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/6281234567890?text=Halo%20Relawan%20Bongsor%20BANI%20MANTAP,%20saya%20butuh%20layanan%20ambulans%20darurat"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 relative z-10 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-900 shadow-lg hover:bg-emerald-50 hover:scale-105 transition-all active:scale-95 cursor-pointer"
          >
            <Phone className="w-4 h-4 text-emerald-700" />
            <span>Hubungi Hotline 24 Jam</span>
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
