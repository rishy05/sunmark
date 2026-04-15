import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { VisionSection } from "@/components/sections/VisionSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { BusinessVerticalsSection } from "@/components/sections/BusinessVerticalsSection";
import { SustainabilitySection } from "@/components/sections/SustainabilitySection";
import { Footer } from "@/components/sections/Footer";

/** Lazy-load below-the-fold sections to split client bundles. */
const MarketFocusSection = dynamic(() =>
  import("@/components/sections/MarketFocusSection").then((m) => ({
    default: m.MarketFocusSection,
  }))
);

const ContactSection = dynamic(() =>
  import("@/components/sections/ContactSection").then((m) => ({
    default: m.ContactSection,
  }))
);

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-soft"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <VisionSection />
        <FounderSection />
        <BusinessVerticalsSection />
        <MarketFocusSection />
        <SustainabilitySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
