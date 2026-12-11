import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MissionSection } from "@/components/MissionSection";
import { RouteShowcaseSection } from "@/components/RouteShowcaseSection";
import { TelemetryBanner } from "@/components/TelemetryBanner";
import { RiderKitSection } from "@/components/RiderKitSection";
import { GalleryMasonry } from "@/components/GalleryMasonry";
import { CyclothonHistorySection } from "@/components/CyclothonHistorySection";
import { SponsorsSection } from "@/components/SponsorsSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactAndMapsSection } from "@/components/ContactAndMapsSection";
import { FooterSection } from "@/components/FooterSection";
import { MotionEnhancements } from "@/components/MotionEnhancements";
import GridScan from "@/components/ui/GridScan";

export default function Home() {
  return (
    <>
      <MotionEnhancements />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-45"
      >
        <GridScan
          lightMode={true}
          linesColor="#cfe6da"
          scanColor="#15803d"
          cells={8}
          depth={3}
          scanDuration={2.4}
          scanDelay={1.6}
          clickEffect="ping"
        />
      </div>
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <MissionSection />
        <RouteShowcaseSection />
        <TelemetryBanner />
        <RiderKitSection />
        <GalleryMasonry />
        <CyclothonHistorySection />
        <SponsorsSection />
        <FaqSection />
        <ContactAndMapsSection />
      </main>
      <FooterSection />
    </>
  );
}
