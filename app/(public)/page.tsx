import { Hero } from "@/components/sections/Hero";
import { QuickTracker } from "@/components/sections/QuickTracker";
import { PillarsBento } from "@/components/sections/PillarsBento";
import { DapilOverview } from "@/components/sections/DapilOverview";
import { EmergencyBanner } from "@/components/sections/EmergencyBanner";
import { getAgregat } from "@/lib/agregator";

export default async function HomePage() {
  const agregat = await getAgregat();

  return (
    <div className="flex flex-col min-h-screen">
      <Hero total={agregat.total} />
      <QuickTracker />
      <PillarsBento agregat={agregat} />
      <DapilOverview />
      <EmergencyBanner />
    </div>
  );
}
