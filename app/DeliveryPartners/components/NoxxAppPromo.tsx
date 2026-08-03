'use client';

import React from 'react';
import Image from 'next/image';

export default function NoxxAppPromo() {
  const highlights = [
    { icon: '/$.png', alt: 'Best Prices Icon', label: 'Best Prices' },
    { icon: '/star.png', alt: 'NoxxRewards Icon', label: 'NoxxRewards™ Points' },
    { icon: '/gift.png', alt: 'Exclusive Deals Icon', label: 'Exclusive Deals' },
  ];

  const sidePills = [
    'Best Prices',
    'Earn Points',
    'Exclusive Offers',
  ];

  return (
    <section className="w-full min-h-[495px] py-10 md:py-20 px-4 sm:px-10 bg-[linear-gradient(71deg,#F9FAFB_0%,#E5E7EB_100%)] flex justify-center items-center font-sans">
      
      {/* Main Card Container */}
      <div className="w-[1360px] max-w-full min-h-[320px] bg-white rounded-2xl shadow-[0px_10px_30px_0px_rgba(0,0,0,0.10)] overflow-hidden relative flex flex-col justify-center">
        
        {/* Top Accent Gradient Border */}
        <div className="w-full h-1 bg-gradient-to-r from-[#E31E24] to-amber-500 absolute top-0 left-0" />

        {/* Content Wrapper */}
        <div className="p-[40px] md:p-[60px] flex flex-col lg:flex-row items-center justify-between gap-10">
          
          {/* Left Column: Heading, Key Benefits, CTA */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
            
            {/* Heading */}
            <h2 className="text-[#E31E24] text-2xl sm:text-3xl font-semibold leading-tight">
              Order with the Noxx App
            </h2>

            {/* Feature Highlights with Icons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8">
              {highlights.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <Image
                    src={item.icon}
                    alt={item.alt}
                    width={20}
                    height={20}
                    className="object-contain"
                  />
                  <span className="text-[#333333] text-base font-semibold leading-6">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Call to Action Button */}
            <button className="w-full sm:w-auto h-[56px] px-8 bg-gradient-to-r from-[#E31E24] to-amber-500 rounded-lg shadow-[0px_4px_15px_0px_rgba(227,30,36,0.30)] flex items-center justify-center gap-3 hover:opacity-95 transition-opacity cursor-pointer">
              <Image
                src="/mob.png"
                alt="Mobile Icon"
                width={20}
                height={20}
                className="object-contain"
              />
              <span className="text-white text-base font-bold leading-6">
                Order with the Noxx App
              </span>
            </button>

          </div>

          {/* Right Column: Feature Badges / Pills */}
          <div className="w-full lg:w-[384px] flex flex-col items-center gap-4">
            {sidePills.map((text) => (
              <div
                key={text}
                className="w-full h-14 bg-gradient-to-r from-[#E31E24]/10 to-amber-500/10 rounded-3xl outline outline-2 outline-offset-[-2px] outline-[#E31E24]/20 flex items-center justify-center"
              >
                <span className="text-[#E31E24] text-base font-semibold leading-6">
                  {text}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}