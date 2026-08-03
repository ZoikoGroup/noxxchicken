'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function FAQHero() {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      console.log('Searching for:', query);
    }
  };

  return (
    <section className="w-full min-h-[384px] bg-gradient-to-r from-[#E31E24] to-[#FF8C00] py-16 px-4 flex flex-col items-center justify-center font-sans">
      <div className="max-w-[850px] w-full text-center space-y-4">
        {/* Main Heading */}
        <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight md:leading-[76.80px]">
          Got Questions? We&apos;ve Got Answers.
        </h1>

        {/* Subtitle */}
        <p className="text-white/90 text-base md:text-lg font-normal leading-7 max-w-[590px] mx-auto">
          From orders to rewards, we&apos;ve made it easy to find the info you need.
        </p>

        {/* Search Form Container */}
        <form 
          onSubmit={handleSearch}
          className="mt-8 max-w-[600px] w-full mx-auto bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] p-2 flex items-center gap-3 transition-shadow focus-within:shadow-lg"
        >
          {/* Search Icon from public/search.png */}
          <div className="pl-3 flex items-center justify-center shrink-0">
            <Image 
              src="/search.png" 
              alt="Search icon" 
              width={20} 
              height={20} 
              className="object-contain"
            />
          </div>

          {/* Search Input */}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type your question..."
            className="flex-1 bg-transparent border-none text-[#666666] placeholder:text-[#757575] text-base focus:outline-none px-1"
          />

          {/* Search Button */}
          <button
            type="submit"
            className="bg-[#E31E24] hover:bg-[#c4181d] text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-200 shrink-0"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
}