import React from 'react';

export default function PressMediaHero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#E31E24] to-[#FF8C00] py-20 md:py-28 px-4 flex items-center justify-center">
      {/* Container to enforce desktop-equivalent sizing while maintaining responsiveness */}
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center text-white">
        
        {/* Title - Locked to a single line on desktop using md:whitespace-nowrap */}
        <h1 className="w-full text-4xl sm:text-5xl md:text-6xl font-bold font-sans tracking-tight leading-[1.2] sm:leading-[1.15] md:whitespace-nowrap">
          Your Official Source for Noxx Chicken News.
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-[680px] text-base sm:text-lg text-white/90 font-normal font-sans leading-relaxed">
          Download logos, photography, and press releases — or contact our PR team for <br className="hidden sm:inline" />
          interviews and media inquiries.
        </p>

        {/* Call-to-Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center">
          {/* Download Media Kit */}
          <a
            href="#media-kit"
            className="w-56 h-14 flex items-center justify-center bg-white rounded-md text-[#E31E24] font-semibold text-base transition-all duration-200 hover:bg-white/95 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            Download Media Kit
          </a>

          {/* Contact PR */}
          <a
            href="#contact"
            className="w-40 h-14 flex items-center justify-center bg-transparent border-2 border-white rounded-md text-white font-semibold text-base transition-all duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            Contact PR
          </a>
        </div>

      </div>
    </section>
  );
}