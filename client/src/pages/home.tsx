import { HeroSection } from "@/components/hero-section";
import { FacilityInfo } from "@/components/facility-info";
import { GallerySection } from "@/components/gallery-section";
import { ComingSoonSection } from "@/components/coming-soon-section";
import { LocationSection } from "@/components/location-section";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FacilityInfo />
      <GallerySection />
      <LocationSection />
      <ComingSoonSection />
    </div>
  );
}
