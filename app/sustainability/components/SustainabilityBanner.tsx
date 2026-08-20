import React from 'react';

export default function SustainabilityBanner() {
  return (
    <section className="w-full bg-[linear-gradient(67deg,rgba(40,167,69,0.9)_0%,rgba(255,140,0,0.8)_100%)] min-h-[320px] py-12 px-6 flex flex-col items-center justify-center text-center overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Heading */}
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight max-w-4xl tracking-tight">
          Every Meal Leaves a Lighter Footprint
        </h1>

        {/* Subtitle - 2 lines split after "building a" */}
        <p className="mt-4 text-white/95 text-base md:text-xl font-light leading-relaxed max-w-[764px]">
          From farm to kitchen to community, we&apos;re building a<br />
          future where great taste and great responsibility go hand in hand.
        </p>

        {/* Action Button */}
        <button
          type="button"
          className="mt-6 w-48 h-11 bg-white text-[#42AF57] text-base font-semibold rounded-lg hover:bg-gray-100 transition-colors shadow-sm flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
        >
          See Our Progress
        </button>
      </div>
    </section>
  );
}