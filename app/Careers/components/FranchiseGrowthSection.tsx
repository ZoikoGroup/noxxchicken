// components/FranchiseGrowthSection.tsx
import React from "react";

export default function FranchiseGrowthSection() {
  return (
    <section className="w-full bg-[#333333] pt-[80px] pb-[80px] px-4 md:px-8 text-center text-white">
      <div className="max-w-[1280px] mx-auto flex flex-col items-center">
        {/* Title */}
        <h2 className="text-white text-2xl md:text-3xl font-semibold                       leading-[51.20px] mb-4">
          Franchise &amp; Partnership Builders Wanted.
        </h2>

        {/* Subtitle Paragraph */}
        <p className="text-white text-base md:text-lg font-normal                       leading-7 max-w-[688px] mb-8">
          We&apos;re scaling fast. Help us build Noxx by developing new territories, signing new
          <br className="hidden md:block" />
          franchisees, and managing partnerships across food, delivery, and events.
        </p>

        {/* Apply Button */}
        <button
          type="button"
          className="bg-[#FFFFFF] hover:bg-gray-100 text-[#F31E24] text-base font-semibold                       leading-6 px-8 py-3.5 rounded-md transition-colors"
        >
          Apply to the Franchise Growth Team
        </button>
      </div>
    </section>
  );
}