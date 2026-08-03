import React from 'react';

export default function GiftCardHero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#E31E24] to-[#FF8C00] py-16 md:py-24 px-4 flex items-center justify-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center text-white">
        
        {/* Title */}
        <h2 className="text-4xl sm:text-5xl font-bold font-sans tracking-tight leading-[1.2] sm:leading-[1.15]">
          Share the Flavor.
        </h2>

        {/* Subtitle */}
        <p className="mt-4 max-w-[480px] text-base sm:text-lg text-white/90 font-normal font-sans leading-relaxed">
          The perfect gift for birthdays, holidays, or just because.
        </p>

        {/* Call-to-Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center">
          
          {/* Buy Digital Gift Card */}
          <a
            href="#digital-gift-card"
            className="w-56 h-14 flex items-center justify-center gap-2 bg-white rounded-md text-[#E31E24] font-semibold text-base transition-all duration-200 hover:bg-white/95 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            <span className="text-lg select-none" role="img" aria-label="email">📧</span>
            <span>Buy Digital Gift Card</span>
          </a>

          {/* Explore Physical Gift Cards */}
          <a
            href="#physical-gift-cards"
            className="w-72 h-14 flex items-center justify-center gap-2 bg-transparent border-2 border-white rounded-md text-white font-semibold text-base transition-all duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            <span className="text-lg select-none" role="img" aria-label="gift">🎁</span>
            <span>Explore Physical Gift Cards</span>
          </a>
          
        </div>

      </div>
    </section>
  );
}