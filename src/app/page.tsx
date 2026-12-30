import { FeatureGrid } from "@/components/organisms/FeatureGrid";
import { Hero } from "@/components/organisms/Hero";
import { LandingTemplate } from "@/components/templates/LandingTemplate";

export default function Home() {
  return (
    <LandingTemplate>
      <Hero />
      <FeatureGrid />
    </LandingTemplate>
  );
}
