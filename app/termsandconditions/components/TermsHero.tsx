"use client";

import React from "react";

export default function TermsHero() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center gap-2">

        {/* Title Heading */}
        <h2 className="text-white text-3xl md:text-4xl font-bold leading-tight md:leading-[57.6px] tracking-tight whitespace-nowrap">
          Clear Terms. Fair Conditions.
        </h2>

        {/* Supporting Subtext */}
        <p className="text-white text-base md:text-lg font-medium leading-7 whitespace-nowrap">
          These Terms govern how you use Noxx Chicken's website, app, rewards, and services.
        </p>

      </div>
    </section>
  );
}