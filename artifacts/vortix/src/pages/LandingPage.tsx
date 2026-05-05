import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import LaunchModesSection from "@/components/LaunchModesSection";
import WorksWithSection from "@/components/WorksWithSection";
import FeaturesSection from "@/components/FeaturesSection";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function LandingPage() {
  useEffect(() => {
    document.title = "Vortix - Deploy. Snipe. Dominate.";
    const favicon = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (favicon) {
      favicon.href = "https://vortexdeployer.com/favicon.webp";
    } else {
      const link = document.createElement("link");
      link.rel = "icon";
      link.href = "https://vortexdeployer.com/favicon.webp";
      document.head.appendChild(link);
    }
    const metaDesc = document.querySelector("meta[name='description']");
    if (!metaDesc) {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = "The only tool you need for launching memecoins. Track, analyze, execute, launch — all from one platform.";
      document.head.appendChild(m);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#06070B] text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <LaunchModesSection />
      <WorksWithSection />
      <FeaturesSection />
      <FaqSection />
      <CtaSection />
      <Footer />
    </div>
  );
}
