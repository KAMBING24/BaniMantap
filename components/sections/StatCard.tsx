"use client";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

export function StatCard({ label, value, sublabel }: { label: string; value: string; sublabel?: string }) {
  return (
    <motion.div whileHover={{ y: -4, scale: 1.01 }} transition={{ type: "spring", stiffness: 300 }}>
      <Card className="group relative overflow-hidden rounded-2xl p-6 transition-shadow hover:shadow-lg">
        <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-emerald-50 opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="relative text-xs font-semibold uppercase tracking-widest text-emerald-700">{label}</div>
        <div className="relative mt-2 text-3xl font-bold tracking-tight text-zinc-900">{value}</div>
        {sublabel && <div className="relative text-xs text-stone-500">{sublabel}</div>}
      </Card>
    </motion.div>
  );
}
