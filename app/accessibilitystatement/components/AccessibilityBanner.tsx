"use client";

import React from "react";

export default function AccessibilityBanner() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center gap-6">

        {/* Title Heading */}
        <h2 className="text-[#FFFFFF] text-3xl md:text-4xl font-bold   leading-tight md:leading-[57.6px] tracking-tight whitespace-nowrap">
          Accessibility for All Guests
        </h2>

        {/* Supporting Subtext forced on a single line */}
        <p className="text-[#FFFFFF] text-base md:text-lg font-medium   leading-7 whitespace-nowrap">
          Noxx Chicken is committed to creating an inclusive experience—online and in our restaurants.
        </p>

      </div>
    </section>
  );
}