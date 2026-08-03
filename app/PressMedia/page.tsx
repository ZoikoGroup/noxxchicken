import React from 'react';
import PressMediaHero from './components/PressMediaHero';
import CoreMediaAssets from './components/CoreMediaAssets';
import WhyNoxxMatters from './components/WhyNoxxMatters';
import MediaContact from './components/MediaContact';

export default function PressMediaPage() {
  return (
    <main className="min-h-screen bg-[#FFFBF7]">
      {/* 1. Hero Header Section */}
      <PressMediaHero />

      {/* 2. Core Media Assets Section */}
      <CoreMediaAssets />

      {/* 3. Why Noxx Matters Grid */}
      <WhyNoxxMatters />

      {/* 4. Media Contact Row */}
      <MediaContact />
    </main>
  );
}