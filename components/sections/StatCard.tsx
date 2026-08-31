import { Card } from "@/components/ui/card";
export function StatCard({ label, value, sublabel }: { label: string; value: string; sublabel?: string }) {
  return (
    <Card className="p-6">
      <div className="text-xs font-semibold uppercase tracking-wide text-stone-500">{label}</div>
      <div className="mt-2 text-2xl font-bold text-zinc-900">{value}</div>
      {sublabel && <div className="text-xs text-stone-500">{sublabel}</div>}
    </Card>
  );
}
