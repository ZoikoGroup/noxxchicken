'use client';

import React, { useState } from 'react';
const categories = [
  'All Menu',
  'Popular Orders',
  'Sides & Beverages',
  'Chicken',
];

export default function BrowseMenu() {
  const [activeCategory, setActiveCategory] = useState('All Menu');

  return (
    <section className="w-full bg-white py-8 px-4">
  <div className="max-w-360 mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-[#E31E24] text-3xl font-semibold text-center font-sans leading-[51.20px] mb-6">
          Browse Our Menu
        </h2>

        {/* Filter Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`h-11 px-6 rounded-md text-base font-medium font-sans transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#E31E24] text-[#FFFFFF]'
                    : 'bg-[#F5F5F5] text-[#000000] hover:bg-[#e8e8e8]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}