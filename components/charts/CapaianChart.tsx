"use client";
import { motion } from "framer-motion";

export function CapaianChart({ data }: { data: { byKecamatan: Record<string, number>; byGender: { L: number; P: number } } }) {
  const maxKec = Math.max(...Object.values(data.byKecamatan), 1);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="font-semibold text-zinc-900">Sebaran per Kecamatan</div>
        <div className="mt-5 space-y-3">
          {Object.entries(data.byKecamatan).map(([k, v], i) => (
            <div key={k} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-stone-700">{k}</span>
                <span className="font-bold text-zinc-900">{v}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-stone-100">
                <motion.div initial={{ width: 0 }} animate={{ width: `${(v / maxKec) * 100}%` }} transition={{ duration: 0.8, delay: 0.1 * i }} className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="font-semibold text-zinc-900">Gender</div>
        <div className="mt-5 grid grid-cols-2 gap-4">
          <motion.div whileHover={{ scale: 1.02 }} className="rounded-2xl bg-gradient-to-br from-sky-50 to-sky-100 p-5 text-center">
            <div className="text-3xl font-bold text-sky-700">{data.byGender.L}</div>
            <div className="text-xs font-medium text-sky-700/70">Laki-laki</div>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} className="rounded-2xl bg-gradient-to-br from-rose-50 to-rose-100 p-5 text-center">
            <div className="text-3xl font-bold text-rose-700">{data.byGender.P}</div>
            <div className="text-xs font-medium text-rose-700/70">Perempuan</div>
          </motion.div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-stone-100 flex">
          <motion.div initial={{ width: 0 }} animate={{ width: `${(data.byGender.L / (data.byGender.L + data.byGender.P)) * 100}%` }} transition={{ duration: 0.9 }} className="bg-sky-500" />
          <motion.div initial={{ width: 0 }} animate={{ width: `${(data.byGender.P / (data.byGender.L + data.byGender.P)) * 100}%` }} transition={{ duration: 0.9, delay: 0.2 }} className="bg-rose-500" />
        </div>
      </motion.div>
    </div>
  );
}
