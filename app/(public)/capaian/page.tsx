import { getAgregat } from "@/lib/agregator";
import { CapaianHero } from "@/components/sections/CapaianHero";
import { CapaianStatsGrid } from "@/components/sections/CapaianStatsGrid";
import { CapaianInteractiveCharts } from "@/components/charts/CapaianInteractiveCharts";
import { CapaianExplorer } from "@/components/sections/CapaianExplorer";

export default async function CapaianPage() {
  const data = await getAgregat();
  const stats = (data as { stats?: { pip2025: number; pip2026: number; total: number } }).stats;

  return (
    <div className="flex flex-col min-h-screen">
      <CapaianHero total={data.total} />
      <CapaianStatsGrid total={data.total} stats={stats} />
      <CapaianInteractiveCharts data={data} />
      <CapaianExplorer data={data.byKelurahan} />
    </div>
  );
}
