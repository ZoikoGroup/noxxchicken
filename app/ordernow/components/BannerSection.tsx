// components/BannerSection.tsx
import React from 'react';

export default function BannerSection() {
  return (
    <section className="w-full min-h-[240px] py-10 px-6 bg-gradient-to-r from-red-600 to-amber-500 flex flex-col items-center justify-center text-center text-white">
      {/* Content container using flex-col and gap for clean vertical spacing */}
      <div className="w-full max-w-[746px] mx-auto flex flex-col items-center justify-center">
        {/* Main Heading */}
        <h1 className="text-3xl md:text-5xl font-bold font-sans leading-tight md:leading-[57.6px] mb-3">
          Your Flavor, Freshly Made, Fast
        </h1>

        {/* Subtitle */}
        <p className="max-w-[662px] text-base md:text-xl font-normal font-sans leading-relaxed md:leading-6 text-white/90 mb-6">
          Order for pickup, delivery, or drive-thru at your nearest Noxx Chicken.
        </p>

        {/* Service Tags */}
        <div className="text-base md:text-xl font-bold font-sans tracking-wide">
          Pickup <span className="opacity-75">|</span> Delivery <span className="opacity-75">|</span> Drive-Thru
        </div>
      </div>
    </section>
  );
}