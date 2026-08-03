import React from 'react';
import GiftCardHero from './components/GiftCardHero';
import DigitalGiftCards from './components/DigitalGiftCards';

export default function GiftCardsPage() {
  return (
    <main className="min-h-screen bg-[#FFFBF7]">
      {/* 1. Hero Section */}
      <GiftCardHero />

      {/* 2. Interactive Customizer Section */}
      <DigitalGiftCards />
    </main>
  );
}