"use client";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MEI", "JUN", "JUL", "AGU", "01", "02", "03", "04", "05", "06", "07", "08"];

export function BongsorSparkline({ byBulan }: { byBulan: Record<string, number> }) {
  // normalize keys: "01" -> "JAN", etc.
  const labelMap: Record<string, string> = { "01": "JAN", "02": "FEB", "03": "MAR", "04": "APR", "05": "MEI", "06": "JUN", "07": "JUL", "08": "AGU" };
  const ordered = ["JAN", "FEB", "MAR", "APR", "MEI", "JUN", "JUL", "AGU"];
  const data = ordered.map((m) => {
    const v = byBulan[m] ?? byBulan[Object.keys(labelMap).find((k) => labelMap[k] === m) || ""] ?? 0;
    return { month: m, total: v };
  });
  // fallback if byBulan uses numeric "01" etc — already handled; if still all zero, use values
  const hasData = data.some((d) => d.total > 0);
  if (!hasData && Object.keys(byBulan).length > 0) {
    // use raw entries as is
    return (
      <div className="h-32 flex items-end gap-1">
        {Object.entries(byBulan).map(([k, v]) => (
          <div key={k} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full bg-emerald-600 rounded-t" style={{ height: `${Math.max(8, (v as number) * 0.8)}px` }} />
            <span className="text-[10px] text-slate-500">{k}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="h-32 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ left: 0, right: 12, top: 8, bottom: 0 }}>
          <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip />
          <Line type="monotone" dataKey="total" stroke="#047857" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
