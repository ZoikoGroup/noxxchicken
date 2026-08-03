"use client";

import React from "react";

export default function MediaHero() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] pt-20 pb-[35px] px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center">
        {/* Headline */}
        <h1 className="text-white text-3xl md:text-5xl font-bold leading-[59.60px] mb-6">
          Governance that Builds Trust.
        </h1>

        {/* Sub-headline */}
        <p className="max-w-[764px] text-white text-xl leading-[30px] mb-10">
          Noxx Chicken operates under Zoiko Foods Corp. with oversight from Zoiko
          <br />
          Group Inc., ensuring decisions are accountable, ethical, and
          sustainable.
        </p>
      </div>
    </section>
  );
}