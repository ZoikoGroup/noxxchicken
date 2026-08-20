import React from 'react';
import Image from 'next/image';

export default function PartnershipHero() {
  return (
    <section className="w-full min-h-[467px] bg-gradient-to-r from-[#E31E24] to-[#FF8C00] flex items-center justify-center px-4 py-12 md:py-16">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight md:leading-[1.2] font-sans">
          Let&apos;s Build Flavor Together.
        </h1>

        {/* Subtitle Description */}
        <p className="mt-4 text-base md:text-lg text-white/90 max-w-2xl font-normal leading-relaxed">
          From supply chain to corporate catering, Noxx thrives through partnerships that
          <br className="hidden sm:inline" /> drive growth, efficiency, and community impact.
        </p>

        {/* Call to Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          {/* Primary CTA */}
          <button
            type="button"
            className="w-full sm:w-auto px-6 py-3.5 bg-white text-[#E31E24] font-semibold text-base rounded-md shadow-sm hover:bg-gray-100 transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <Image
              src="/note.png"
              alt="Proposal icon"
              width={20}
              height={20}
              className="w-5 h-5 shrink-0"
            />
            <span>Submit a Proposal</span>
          </button>

          {/* Secondary CTA */}
          <button
            type="button"
            className="w-full sm:w-auto px-6 py-3.5 bg-transparent border-2 border-white text-white font-semibold text-base rounded-md hover:bg-white/10 transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <Image
              src="/bag.png"
              alt="Business Development icon"
              width={20}
              height={20}
              className="w-5 h-5 shrink-0"
            />
            <span>Talk to Our Business Development Team</span>
          </button>
        </div>
      </div>
    </section>
  );
}