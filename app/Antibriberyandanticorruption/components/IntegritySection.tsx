// components/IntegritySection.tsx
import React from "react";

export default function IntegritySection() {
  return (
    <section className="relative w-full h-60 bg-gradient-to-r from-red-600 to-amber-500 overflow-hidden">
      
      {/* Heading */}
      <div className="absolute top-[55px] left-1/2 -translate-x-1/2 w-full max-w-[532.5px] h-14 flex items-center justify-center text-center text-white text-5xl font-bold               leading-[57.6px]">
        Integrity in Every Deal
      </div>

      {/* Description */}
      <div className="absolute top-[123px] left-1/2 -translate-x-1/2 w-full max-w-[690px] px-4 text-center text-white text-lg font-light               leading-7">
        Noxx Chicken has zero tolerance for bribery, corruption, or unethical practices -
        <br />
        across our restaurants, supply chain, and franchise network.
      </div>

    </section>
  );
}