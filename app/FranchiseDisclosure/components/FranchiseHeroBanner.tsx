"use client";

import React from "react";

export default function MediaHero() {
  return (
<section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] pt-20 pb-[35px] px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center">

        {/* Headline */}
        <h1 className="text-white text-3xl md:text-5xl font-bold leading-[57.60px] mb-6">
          Franchising with Transparency.
        </h1>

        {/* Sub-headline */}
        <p className="max-w-[764px] text-white text-xl leading-7 mb-10">
          We comply with international franchise laws and provide full
          <br />
          disclosure where required.
        </p>

      </div>
    </section>
  );
}