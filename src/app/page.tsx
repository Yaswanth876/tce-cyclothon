import dynamic from "next/dynamic";
import { MobileRegistrationBar } from "@/components/MobileRegistrationBar";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MissionSection } from "@/components/MissionSection";
import { RouteShowcaseSection } from "@/components/RouteShowcaseSection";
import { RiderKitSection } from "@/components/RiderKitSection";
import { CyclothonHistorySection } from "@/components/CyclothonHistorySection";
import { SponsorsSection } from "@/components/SponsorsSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactAndMapsSection } from "@/components/ContactAndMapsSection";
import { FooterSection } from "@/components/FooterSection";
import BackgroundScene from "@/components/ui/BackgroundScene";

const GalleryMasonry = dynamic(() =>
  import("@/components/GalleryMasonry").then((mod) => mod.GalleryMasonry)
);

export default function Home() {
  return (
    <>
      <BackgroundScene />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <MissionSection />
        <RouteShowcaseSection />
        <RiderKitSection />
        <GalleryMasonry />
        <CyclothonHistorySection />
        <SponsorsSection />
        <FaqSection />
        <ContactAndMapsSection />
      </main>
      <FooterSection />
      <MobileRegistrationBar />
    </>
  );
}
