'use client';

import React, { useState } from 'react';

export default function NutritionHero() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
  };

  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] py-16 lg:py-20 px-4">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center">
        {/* Badge with 5px bottom padding */}
        <div className="inline-flex items-center justify-center bg-white/90 rounded-full px-6 pt-2.5 pb-[5px] mb-6">
          <span className="text-[#E31E24] text-base font-semibold font-sans leading-6">
            Nutrition Facts
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-white text-3xl sm:text-4xl lg:text-[40px] font-bold font-sans leading-tight lg:leading-[76.80px] max-w-[665px] mb-4">
          Transparency You Can Trust
        </h1>

        {/* Subtitle */}
        <p className="text-white/90 text-base sm:text-lg font-normal font-sans leading-7 max-w-[688px] mb-8">
          See exactly what goes into every Noxx Chicken meal — nutrition facts, allergens,
          <br className="hidden sm:inline" /> and certifications.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="w-full max-w-[600px] bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] p-2 flex items-center gap-2"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Find nutrition facts for [menu item]"
            className="flex-1 px-4 py-2.5 text-[#757575] placeholder-[#757575] text-base font-normal font-sans outline-none rounded-lg bg-transparent"
          />
          <button
            type="submit"
            className="bg-[#E31E24] hover:bg-[#c9181d] transition-colors text-white text-sm font-semibold font-sans px-6 py-3 rounded-lg shrink-0"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
}