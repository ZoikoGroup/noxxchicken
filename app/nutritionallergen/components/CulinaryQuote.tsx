'use client';

import React from 'react';

export default function CulinaryQuote() {
  return (
    <section className="w-full bg-[#FFF8F0] min-h-[384px] py-16 px-6 md:px-10 flex flex-col items-center justify-center font-sans">
      <div className="max-w-[800px] w-full space-y-6">
        
        {/* Main Quote Card - Fixed 250px Height */}
        <div className="bg-white rounded-xl h-[250px] px-8 sm:px-12 shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] border-l-4 border-[#E31E24] text-center flex items-center justify-center">
          <p className="text-[#333333] text-lg font-normal italic leading-[29px] inline">
            {/* Large Opening Quote */}
            <span className="text-[#E31E24] text-5xl font-normal not-italic align-middle mr-2 leading-none">
              &quot;
            </span>

            At Noxx Chicken, flavor starts with carefully sourced herbs &amp; spices. We
            <br className="hidden sm:inline" />
            believe in full transparency — no hidden ingredients, just bold taste and
            <br className="hidden sm:inline" />
            integrity in every meal.

            {/* Large Closing Quote */}
            <span className="text-[#E31E24] text-5xl font-normal not-italic align-middle ml-2 leading-none">
              &quot;
            </span>
          </p>
        </div>

        {/* Attribution Subtitle */}
        <div className="text-center">
          <span className="text-[#666666] text-base font-semibold leading-6">
            — Noxx Chicken Culinary Team
          </span>
        </div>

      </div>
    </section>
  );
}