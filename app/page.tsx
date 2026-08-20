import React from "react";
import PromoBar from "./Homepage/components/PromoBar";
import Hero from "./Homepage/components/Hero";
import FlavorPalettesSection from "./Homepage/components/FlavorPalettesSection";
import StorySection from "./Homepage/components/StorySection";
import AboutSection from "./Homepage/components/AboutSection";
import TestimonialsSection from "./Homepage/components/TestimonialsSection";
import RewardsSection from "./Homepage/components/RewardsSection";
import NoxxTvSection from "./Homepage/components/NoxxTvSection";
import CateringSection from "./Homepage/components/CateringSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <PromoBar />
      <Hero />
      <FlavorPalettesSection />
      <StorySection />
      <AboutSection />
      <TestimonialsSection />
      <RewardsSection />
      <NoxxTvSection />
      <CateringSection />
    </main>
  );
}
