import React from 'react';
import Image from 'next/image';

interface PartnerCard {
  id: string;
  icon: string;
  title: string;
  description: React.ReactNode;
  tags: string[];
}

const partnerData: PartnerCard[] = [
  {
    id: 'funding',
    icon: '/$.png',
    title: 'Funding',
    description: (
      <>
        Direct donations and fundraising campaigns to<br />support partner organization goals and initiatives.
      </>
    ),
    tags: ['Grant funding', 'Campaign support', 'Event sponsorship'],
  },
  {
    id: 'food',
    icon: '/foodd.png',
    title: 'Food',
    description: (
      <>
        Surplus meals and catering for charity events,<br />ensuring no good food goes to waste.
      </>
    ),
    tags: ['Daily donations', 'Event catering', 'Emergency relief'],
  },
  {
    id: 'volunteering',
    icon: '/hand.png',
    title: 'Volunteering',
    description: (
      <>
        Staff and franchisee-led initiatives that bring our<br />team directly into the community.
      </>
    ),
    tags: ['Team volunteer days', 'Skills sharing', 'Mentorship programs'],
  },
];

export default function HowWePartner() {
  return (
    <section className="w-full bg-[#FFF8F0] py-16 px-4 sm:px-6 lg:px-10 font-sans">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#333333] text-3xl sm:text-4xl font-semibold leading-tight tracking-tight">
            How We Partner
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {partnerData.map((item) => (
            <div
              key={item.id}
              className="bg-[#FFFFFF] border border-[#EFEFEF] rounded-2xl p-8 flex flex-col justify-between items-center text-center shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="w-full flex flex-col items-center">
                {/* Icon Image */}
                <div className="w-16 h-16 relative flex items-center justify-center mb-4">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={56}
                    height={56}
                    className="object-contain"
                  />
                </div>

                {/* Title */}
                <h3 className="text-[#E31E24] text-2xl font-bold leading-8 mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-[#666666] text-base font-normal leading-6 mb-6">
                  {item.description}
                </p>
              </div>

              {/* Aligned Tag Rows Container */}
              <div className="w-full flex flex-col items-center justify-center gap-2 mt-auto">
                {/* Top Row Tags */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {item.tags.slice(0, 2).map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-[#E31E24] text-[#FFFFFF] text-xs font-semibold px-3 py-1.5 rounded-xl leading-5 inline-block"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bottom Row Tag (Center-aligned to match Figma structure) */}
                {item.tags[2] && (
                  <div className="flex justify-center">
                    <span className="bg-[#E31E24] text-[#FFFFFF] text-xs font-semibold px-3 py-1.5 rounded-xl leading-5 inline-block">
                      {item.tags[2]}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}