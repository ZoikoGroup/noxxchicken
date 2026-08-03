import React from 'react';
import Image from 'next/image';

const activities = [
  'Pilot compostable packaging in Caribbean stores',
  'Redistribution program for unsold food',
  'Exploring partnerships with responsible local suppliers',
  'Early supply chain review via Zoiko Foods Corp',
];

export default function WhatWeAreDoingNow() {
  return (
    <section className="w-full bg-[#FFF8F0] py-20 px-4">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-[#E31E24] text-3xl font-semibold text-center font-sans leading-[51.20px] mb-8">
          What We're Doing Now
        </h2>

        {/* Content Card */}
        <div className="w-full max-w-[1360px] bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] p-10 flex flex-col justify-between">
          {/* Action Items List */}
          <div className="w-full flex flex-col">
            {activities.map((item, index) => (
              <div
                key={index}
                className={`w-full py-3 flex items-center gap-3 ${
                  index !== activities.length - 1 ? 'border-b border-[#E5E5E5]' : ''
                }`}
              >
                {/* Tick Image */}
                <div className="relative w-4 h-4 shrink-0 flex items-center justify-center">
                  <Image
                    src="/tick.png"
                    alt="Check icon"
                    width={16}
                    height={16}
                    className="object-contain"
                  />
                </div>

                <span className="text-[#333333] text-base font-normal leading-6">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Footer Disclaimer (Italics) */}
          <div className="mt-8 text-[#333333] text-base font-normal italic leading-6">
            Only what's happening now – nothing aspirational disguised as "done."
          </div>
        </div>
      </div>
    </section>
  );
}