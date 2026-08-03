import React from 'react';

export default function SustainibilityHero() {
  return (
    <section className="w-full h-60 bg-gradient-to-r from-[#E31E24] to-[#FF8C00] flex flex-col items-center justify-center text-center px-4">
      <div className="max-w-[1440px] mx-auto space-y-2">
        {/* Main Heading */}
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold font-sans leading-tight md:leading-[76.80px]">
          Better Flavor | Better Future
        </h1>

        {/* Subheading */}
        <p className="text-white/90 text-base md:text-lg font-normal font-sans leading-relaxed md:leading-7 max-w-3xl">
          We're taking practical steps today to make Noxx more sustainable tomorrow.
        </p>
      </div>
    </section>
  );
}