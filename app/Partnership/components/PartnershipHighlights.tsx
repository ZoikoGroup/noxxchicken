import React from 'react';
import Image from 'next/image';

interface HighlightItem {
  iconSrc: string;
  title: string;
  line1: string;
  line2: string;
}

const highlights: HighlightItem[] = [
  {
    iconSrc: '/g1.png',
    title: 'Noxx x UberEats',
    line1: 'Expanding reach across the USA and UK markets',
    line2: 'with seamless delivery integration.',
  },
  {
    iconSrc: '/g2.png',
    title: 'Caribbean Packaging Supplier',
    line1: 'Sustainable packaging rollout partnership driving',
    line2: 'environmental innovation.',
  },
  {
    iconSrc: '/g3.png',
    title: 'Corporate Catering Pilot',
    line1: 'Serving workplace meals at scale with enterprise-',
    line2: 'level service.',
  },
];

export default function PartnershipHighlights() {
  return (
    <section className="w-full bg-[#FFF8F0] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-[#28A745] text-center mb-12 leading-tight">
          Current Partnership Highlights
        </h2>

        {/* 3 Cards Grid - Dynamic Height */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full">
          {highlights.map((item, index) => (
            <div
              key={index}
              /* Increased top & bottom padding by 4px to py-[46px], completely dynamic height */
              className="w-full bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] border-t-4 border-[#28A745] px-2 sm:px-4 py-[46px] flex flex-col items-center text-center justify-center transition-transform hover:-translate-y-1 duration-200"
            >
              {/* Icon */}
              <div className="w-14 h-14 relative flex items-center justify-center shrink-0 mb-6">
                <Image
                  src={item.iconSrc}
                  alt={item.title}
                  width={56}
                  height={56}
                  className="w-14 h-14 object-contain"
                />
              </div>

              {/* Card Title - Single Line */}
              <h3 className="text-lg sm:text-xl lg:text-[22px] xl:text-2xl font-semibold text-[#333333] leading-snug mb-2 whitespace-nowrap tracking-tight">
                {item.title}
              </h3>

              {/* Card Description - Strictly Two Lines */}
              <p className="text-xs sm:text-[13px] lg:text-[15px] xl:text-base font-normal text-[#333333] leading-6 tracking-tight w-full">
                <span className="block whitespace-nowrap">{item.line1}</span>
                <span className="block whitespace-nowrap">{item.line2}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}