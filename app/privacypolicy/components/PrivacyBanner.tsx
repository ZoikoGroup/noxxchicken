"use client";

import React from "react";

export default function PrivacyBanner() {
  return (
    <section className="w-full bg-gradient-to-br from-[#E31E24] to-[#FF8C00] overflow-hidden flex justify-center">
      <div className="w-full max-w-[1440px] h-60 px-6 flex flex-col items-center justify-center text-center gap-2">
        
        {/* Banner Title */}
        <h1 className="text-white text-4xl font-bold                                  leading-[57.60px] max-w-[622px]">
          Your Privacy Matters to Us
        </h1>

        {/* Banner Subtitle */}
        <p className="text-white text-lg font-medium                                  leading-7 max-w-[673px]">
          We collect only what&apos;s needed to serve you better, and we protect it with care.
        </p>

      </div>
    </section>
  );
}