"use client";

import React from "react";

export default function MediaHero() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] py-20 px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center">
        
        {/* Headline */}
        <h1 className="text-white text-3xl md:text-5xl font-bold                                                                                              leading-[57.60px] mb-6">
          The Latest from Noxx Chicken: <br />
          Press & Media
        </h1>

        {/* Sub-headline */}
        <p className="max-w-[764px] text-white text-xl                                                                                     ormal                                                                                              leading-7 mb-10">
          Explore our press releases, media coverage, and company updates. Get the<br />
          stories behind our innovation, community impact, and award-winning flavors.
        </p>

        {/* CTA Buttons Container */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-8 py-3 bg-white rounded-lg text-[#E6373A] text-base font-semibold                                                                                              hover:bg-gray-100 transition-colors">
            Subscribe to Press Releases
          </button>
          <button className="px-8 py-3 bg-[#FF8C00] rounded-lg text-white text-base font-semibold                                                                                              hover:bg-[#e07b00] transition-colors">
            Contact Media Relations
          </button>
        </div>

      </div>
    </section>
  );
}