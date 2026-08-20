'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function FlavorQuiz() {
  const [selectedOption, setSelectedOption] = useState<'smoky' | 'zesty' | null>(null);

  return (
    <section className="w-full bg-[#FFF8F0] py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-semibold text-[#333333] leading-tight">
            Find Your Flavor Identity
          </h2>
          <p className="mt-2 pt-[1.5px] text-base sm:text-lg text-[#666666] leading-relaxed font-light">
            Answer a few quick questions to discover your perfect flavor profile
          </p>
        </div>

        {/* Quiz Card */}
        <div className="max-w-[800px] mx-auto bg-white rounded-2xl shadow-[0px_8px_25px_0px_rgba(0,0,0,0.10)] p-6 sm:p-10 flex flex-col">
          {/* Progress Bar Container */}
          <div className="w-full bg-[#E0E0E0] h-2 rounded-full overflow-hidden mb-4">
            <div className="w-[25%] h-full bg-gradient-to-r from-[#E31E24] to-amber-500 rounded-full transition-all duration-300" />
          </div>

          {/* Question Step Indicator */}
          <span className="text-sm font-semibold text-[#666666] mb-6">
            Question 1 of 4
          </span>

          {/* Question Title */}
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#333333] text-center leading-snug mb-8 sm:mb-10">
            Do you prefer smoky BBQ or zesty citrus?
          </h3>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            {/* Option 1: Smoky BBQ */}
            <button
              type="button"
              onClick={() => setSelectedOption('smoky')}
              className={`flex flex-col items-center text-center pt-[33px] pb-6 px-6 sm:px-8 rounded-xl bg-[#F8F8F8] border-0 transition-all cursor-pointer ${
                selectedOption === 'smoky'
                  ? 'ring-2 ring-[#E31E24] shadow-md'
                  : 'hover:bg-stone-100'
              }`}
            >
              {/* Icon slot matching Figma text-5xl size (48px x 48px) */}
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <Image
                  src="/fire.png"
                  alt="Smoky BBQ Icon"
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain"
                />
              </div>
              <h4 className="text-lg font-semibold text-[#E31E24] mb-2">
                Smoky BBQ
              </h4>
              <p className="text-base text-[#333333] font-normal leading-relaxed">
                Rich, deep flavors with a hint of<br className="hidden sm:inline" /> smokiness
              </p>
            </button>

            {/* Option 2: Zesty Citrus */}
            <button
              type="button"
              onClick={() => setSelectedOption('zesty')}
              className={`flex flex-col items-center text-center pt-[33px] pb-6 px-6 sm:px-8 rounded-xl bg-[#F8F8F8] border-0 transition-all cursor-pointer ${
                selectedOption === 'zesty'
                  ? 'ring-2 ring-[#E31E24] shadow-md'
                  : 'hover:bg-stone-100'
              }`}
            >
              {/* Icon slot matching Figma text-5xl size (48px x 48px) */}
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <Image
                  src="/lemon.png"
                  alt="Zesty Citrus Icon"
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain"
                />
              </div>
              <h4 className="text-lg font-semibold text-[#E31E24] mb-2">
                Zesty Citrus
              </h4>
              <p className="text-base text-[#333333] font-normal leading-relaxed">
                Bright, tangy flavors that awaken the<br className="hidden sm:inline" /> palate
              </p>
            </button>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-auto pt-2">
            <button
              type="button"
              className="h-12 px-6 rounded-md border-2 border-[#E31E24] text-[#E31E24] font-semibold text-base hover:bg-red-50 transition-colors cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              className="h-12 px-6 rounded-md bg-[#E31E24] text-white font-semibold text-base hover:bg-[#c4171d] transition-colors cursor-pointer shadow-sm"
            >
              Next Question
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}