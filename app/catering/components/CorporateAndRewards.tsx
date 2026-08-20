import React from 'react';
import Image from 'next/image';

export default function CorporateAndRewards() {
  const cards = [
    {
      iconSrc: '/24.png',
      iconAlt: 'Corporate Accounts',
      title: 'Corporate Accounts',
      description: (
        <>
          Set up a business profile to track spending, earn credits, and get priority
          <br className="hidden sm:inline" /> booking for events.
        </>
      ),
      features: [
        'Monthly billing options',
        'Dedicated account manager',
        'Volume discounts',
        'Priority scheduling',
      ],
      buttonText: 'Create Corporate Account',
      buttonStyle: 'bg-[#E31E24] hover:bg-[#c2181d] text-white',
    },
    {
      iconSrc: '/goal.png',
      iconAlt: 'NoxxRewards Boost',
      title: 'NoxxRewards Boost',
      description: (
        <>
          Earn 3x points on all catering orders and unlock exclusive benefits for
          <br className="hidden sm:inline" /> future events.
        </>
      ),
      features: [
        'Triple points on catering',
        'Free upgrades available',
        'Early access to new menu items',
        'Birthday party discounts',
      ],
      buttonText: 'Join NoxxRewards',
      buttonStyle: 'bg-[#FF8C00] hover:bg-[#e07b00] text-white',
    },
  ];

  return (
    <section className="w-full bg-[#FFFFFF] py-[80px] px-4 md:px-8 font-['Inter',sans-serif]">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-t-[5px] border-[#E31E24] p-[40px] flex flex-col justify-between h-auto md:h-[410px]"
          >
            {/* Header & Body Content */}
            <div>
              {/* Title with Icon */}
              <div className="flex items-center gap-3 mb-[24px]">
                <div className="w-7 h-7 flex-shrink-0 relative">
                  <Image
                    src={card.iconSrc}
                    alt={card.iconAlt}
                    width={28}
                    height={28}
                    className="object-contain w-full h-full"
                  />
                </div>
                <h3 className="text-[#E31E24] text-2xl font-bold leading-8">
                  {card.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-[#333333] text-base font-normal leading-6 mb-[28px]">
                {card.description}
              </p>

              {/* Bullet Features List */}
              <ul className="space-y-[12px] pl-2">
                {card.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center text-[#666666] text-base font-normal leading-6"
                  >
                    <span className="inline-block w-2 h-2 rounded-full bg-[#666666] mr-3 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Button with increased spacing */}
            <div className="mt-8">
              <button
                type="button"
                className={`px-6 py-2.5 rounded-md text-base font-semibold transition-colors duration-200 shadow-sm ${card.buttonStyle}`}
              >
                {card.buttonText}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}