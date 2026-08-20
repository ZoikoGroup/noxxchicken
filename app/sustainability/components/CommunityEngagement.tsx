import React from 'react';
import Image from 'next/image';

const cards = [
  {
    id: 1,
    icon: '/trophy.png',
    alt: 'Trophy icon',
    title: 'Noxx Rewards for Impact',
    description: (
    <p className="w-full text-base font-normal leading-6 text-[#666666] whitespace-nowrap">
  Customers earn points for recycling or bringing
  <br />
  their own cups.
</p>
    ),
    buttonText: 'Learn More',
    buttonWidth: 'w-[128px]',
  },
  {
    id: 2,
    icon: '/00.png',
    alt: 'Graduation cap icon',
    title: 'Zoiko Foundation Grants',
    description: (
      <>
        Micro-grants for schools and youth-led
        <br />
        environmental projects.
      </>
    ),
    buttonText: 'Apply for Grant',
    buttonWidth: 'w-[160px]',
  },
  {
    id: 3,
    icon: '/leaves.png',
    alt: 'Leaves icon',
    title: '#NoxxForNature Campaign',
    description: (
  <p className="w-full text-base font-normal leading-6 text-[#666666] whitespace-nowrap">
  Social media stories showcasing local clean-up
  <br />
  days and green initiatives.
</p>
    ),
    buttonText: 'Join Campaign',
    buttonWidth: 'w-[160px]',
  },
];

export default function CommunityEngagement() {
  return (
    <section className="w-full bg-white pt-[81px] pb-[100px] px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Title */}
        <h2 className="text-[#333333] text-[32px] font-semibold text-center leading-[40px]">
          Community Engagement
        </h2>

        {/* 3 Cards Grid */}
        <div className="mt-[24.59px] grid grid-cols-1 md:grid-cols-3 gap-[24px] w-full max-w-[1232px]">
          {cards.map((card) => (
            <div
              key={card.id}
              className="w-full bg-[#F9F9F9] rounded-2xl flex flex-col items-center justify-between p-[32px] text-center"
            >
              {/* Icon */}
              <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                <Image
                  src={card.icon}
                  alt={card.alt}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>

              {/* Title & Description Container */}
              <div className="flex flex-col items-center my-6 space-y-2">
                <h3 className="text-[#3FB057] text-[24px] font-bold leading-8">
                  {card.title}
                </h3>
                <p className="text-[#666666] text-base font-light leading-6">
                  {card.description}
                </p>
              </div>

              {/* Button */}
              <button
                type="button"
                className={`${card.buttonWidth} h-[48px] rounded-lg border-2 border-[#3FB057] text-[#3FB057] hover:bg-[#3FB057] hover:text-white text-base font-semibold transition-colors duration-200 flex items-center justify-center shrink-0`}
              >
                {card.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}