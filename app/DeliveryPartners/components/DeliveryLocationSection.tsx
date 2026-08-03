'use client';

import React from 'react';

export default function DeliveryLocationSection() {
  return (
    <section className="w-full bg-[#FFF8F0] flex justify-center overflow-hidden font-sans py-12">
      {/* 1440px Outer Container */}
      <div className="w-[1440px] max-w-full flex flex-col items-center justify-center text-center px-4">
        
        {/* Title */}
        <h2 className="text-[#E31E24] text-2xl font-semibold leading-snug max-w-2xl">
          Not seeing the right delivery options?
        </h2>

        {/* Subtitle */}
        <p className="text-[#333333] text-base font-normal leading-normal mt-2 max-w-xl">
          We&apos;ll detect your location to show available services in your area.
        </p>

        {/* Detect My Location Button */}
        <button className="mt-6 px-6 h-12 bg-gradient-to-r from-[#E31E24] to-[#FF8000] hover:opacity-90 transition-opacity rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-sm">
          <span className="text-white text-base font-bold leading-none">📍</span>
          <span className="text-white text-sm font-semibold leading-none">
            Detect My Location
          </span>
        </button>

        {/* Manual Selection Wrapper */}
        <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
          <span className="text-[#333333] text-base font-normal leading-6">
            Or select manually:
          </span>

          {/* Country Selector Dropdown Input */}
          <div className="w-80 sm:w-96 h-10 bg-[#FFFFFF] rounded-md border border-[#E5E5E5] flex items-center px-4 text-left">
            <span className="text-[#000000] text-sm font-normal leading-4">
              United States
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}