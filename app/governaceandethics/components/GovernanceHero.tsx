import React from 'react';

export default function GovernanceHero() {
  return (
    <section 
      id="governance-hero" 
      aria-labelledby="governance-hero-title"
      className="relative w-full min-h-[240px] bg-gradient-to-r from-[#E62521] to-[#FC7E04] py-12 px-4 flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Top Subtle Overlay Gradient */}
      <div 
        className="absolute inset-x-0 top-0 h-16 bg-gradient-to-br from-[#E31E24]/10 to-[#FF8C00]/10 pointer-events-none" 
        aria-hidden="true" 
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-4">
        <h1 
          id="governance-hero-title" 
          className="text-white text-4xl sm:text-5xl font-bold font-sans leading-tight sm:leading-[57.6px]"
        >
          Integrity at Every Level
        </h1>
        <p className="text-white/90 text-base sm:text-lg font-normal font-sans leading-relaxed sm:leading-8 max-w-3xl">
          From our kitchens to our boardroom, we follow Zoiko Group&apos;s global
          <br className="hidden sm:inline" />
          governance and ethics framework — built on trust, fairness, and responsibility.
        </p>
      </div>
    </section>
  );
}