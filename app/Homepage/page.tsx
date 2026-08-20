import React from 'react';
import PromoBar from './components/PromoBar';
import Hero from './components/Hero';
import FlavorPalettesSection from './components/FlavorPalettesSection';
import StorySection from './components/StorySection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import RewardsSection from './components/RewardsSection';
import NoxxTvSection from './components/NoxxTvSection';
import CateringSection from './components/CateringSection';

export default function Page() {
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
