import React from 'react';
import Image from 'next/image';

const frameworkCards = [
  {
    iconSrc: '/mob.png',
    alt: 'Food Safety Icon',
    title: 'Food Safety',
    description:
      'Comprehensive protocols ensuring the highest standards in food preparation, storage, and service',
  },
  {
    iconSrc: '/$.png',
    alt: 'Financial Transparency Icon',
    title: 'Financial Transparency',
    description:
      'Clear financial reporting and accountability measures across all franchise operations',
  },
  {
    iconSrc: '/24.png',
    alt: 'Franchise Operations Icon',
    title: 'Franchise Operations',
    description:
      'Ethical franchising practices with transparent agreements and ongoing support',
  },
  {
    iconSrc: '/work.png',
    alt: 'Labor & Human Rights Icon',
    title: 'Labor & Human Rights',
    description:
      'Commitment to fair employment practices and respect for all team members',
  },
];

export default function GovernanceFramework() {
  return (
    <section id="governance-framework" className="w-full bg-[#FFF8F0] py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        
        {/* Main Section Header */}
        <h2 className="text-[#333333] text-3xl font-semibold font-sans leading-10 text-center">
          Our Governance Framework
        </h2>

        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-16 max-w-6xl mx-auto w-full">
          
          {/* Left Column: Subtitle + 2x2 Cards Grid */}
          <div className="flex-1 flex flex-col gap-8 w-full">
            
            {/* Subtitle Paragraph */}
            <p className="text-[#333333] text-lg font-normal font-sans leading-7 max-w-[823px]">
              Noxx Chicken governance is guided by{' '}
              <span className="text-[#E31E24] font-bold">Zoiko Group Inc.</span>, applied
              through Zoiko Foods Corp. Our framework is anchored in international best practices across all aspects of our operations.
            </p>

            {/* 4 Feature Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              {frameworkCards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg p-5 shadow-[0px_2px_10px_0px_rgba(0,0,0,0.10)] flex flex-row items-start gap-4 text-left w-full h-[140px] box-border"
                >
                  {/* Left-Aligned Icon */}
                  <div className="relative w-10 h-10 shrink-0 mt-0.5 flex items-center justify-center">
                    <Image
                      src={card.iconSrc}
                      alt={card.alt}
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  </div>

                  {/* Title & Description Container */}
                  <div className="flex flex-col gap-1 flex-1 min-w-0">
                    <h3 className="text-[#E31E24] text-base sm:text-lg font-bold font-sans leading-6 truncate">
                      {card.title}
                    </h3>
                    <p className="text-[#666666] text-xs sm:text-sm font-normal font-sans leading-5 line-clamp-2">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Compliance Oversight Container (Strictly 300px x 308.3px) */}
          <div className="w-[300px] min-w-[300px] max-w-[300px] h-[308.3px] min-h-[308.3px] max-h-[308.3px] bg-gradient-to-br from-[#E31E24] to-[#FC7E04] text-white rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-md shrink-0 self-center lg:self-start box-border">
            <h3 className="text-2xl font-bold font-sans leading-8 mb-3">
              Compliance
              <br />
              Oversight
            </h3>
            <p className="text-white/90 text-sm font-normal font-sans leading-6 max-w-[240px]">
              All governance activities are overseen by the Zoiko Foods Corp. compliance team, ensuring consistent application of our ethical standards across all markets.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}