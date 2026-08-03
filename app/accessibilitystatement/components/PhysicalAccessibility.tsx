"use client";

import React from "react";

export default function PhysicalAccessibility() {
  return (
    <section className="w-full bg-white py-12 px-6 md:px-12 flex justify-center">
      <div className="w-full max-w-[1360px] min-h-[256px] bg-gradient-to-r from-[#FAFAFA] to-[#F5F5F5] rounded-xl border-l-[6px] border-[#E31E24] pt-[73px] pb-12 pl-[36px] pr-[36px] flex flex-col justify-start gap-6 overflow-hidden">
        
        {/* Section Title */}
        <h2 className="text-[#E31E24] text-3xl font-semibold     leading-10">
          Restaurant & Physical Accessibility
        </h2>

        {/* Content Stack */}
        <div className="flex flex-col gap-4 w-full">
          
          {/* First Paragraph: Fits perfectly in exactly two lines using fluid text scaling */}
          <p className="text-[#333333] text-[clamp(11px,1.15vw,16px)] font-normal     leading-relaxed line-clamp-2">
            New store designs include wheelchair-accessible entrances and restrooms (where legally required). Our staff is trained to assist guests with accessibility needs, and large-print
            <br className="hidden lg:inline" />
            menus are available upon request.
          </p>

          {/* Second Paragraph: Fits on exactly one line using fluid text scaling so no words are cut off */}
          <p className="text-[#333333] text-[clamp(10px,1.1vw,16px)] font-normal     leading-relaxed whitespace-nowrap">
            Franchisees are required to follow local accessibility laws and Zoiko Foods guidelines. While older stores may not yet meet all standards, they are being upgraded where feasible.
          </p>
          
        </div>

      </div>
    </section>
  );
}