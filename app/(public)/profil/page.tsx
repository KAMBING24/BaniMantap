import { ProfileHero } from "@/components/sections/ProfileHero";
import { ProfileBioBento } from "@/components/sections/ProfileBioBento";
import { ProfileValues } from "@/components/sections/ProfileValues";
import { ProfileTimeline } from "@/components/sections/ProfileTimeline";
import { ProfileCTA } from "@/components/sections/ProfileCTA";

export default function ProfilPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <ProfileHero />
      <ProfileBioBento />
      <ProfileValues />
      <ProfileTimeline />
      <ProfileCTA />
    </div>
  );
}
