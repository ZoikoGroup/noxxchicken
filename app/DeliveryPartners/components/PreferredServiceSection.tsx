'use client';

import React from 'react';
import Image from 'next/image';

export default function PreferredServiceSection() {
  const partnerCards = [
    {
      name: 'UberEats',
      iconImg: '/gg.png',
      iconBg: 'bg-[#00D15C]',
      borderColor: 'border-[#00D15C]',
      availability: 'Available Nationwide',
      rating: '4.8★',
      tags: ['Fast Delivery', 'Live Tracking'],
      buttonText: 'Order on UberEats',
      leftPos: 'left-[40px]',
    },
    {
      name: 'DoorDash',
      iconImg: '/rr.png',
      iconBg: 'bg-[#FF3008]',
      borderColor: 'border-[#FF3008]',
      availability: 'Available Nationwide',
      rating: '4.7★',
      tags: ['DashPass', 'Group Orders'],
      buttonText: 'Order on DoorDash',
      leftPos: 'left-[503.33px]',
    },
    {
      name: 'Grubhub',
      iconImg: '/oo.png',
      iconBg: 'bg-[#FF8000]',
      borderColor: 'border-[#FF8000]',
      availability: 'Major Cities',
      rating: '4.6★',
      tags: ['Grubhub+', 'Pre-Order'],
      buttonText: 'Order on Grubhub',
      leftPos: 'left-[966.66px]',
    },
  ];

  return (
    <section className="w-full bg-white flex justify-center overflow-hidden font-sans">
      
      {/* 1440px Wrapper */}
      <div className="w-[1440px] max-w-full h-[487px] relative">
        
        {/* Section Heading */}
        <h2 className="w-[523.68px] h-10 left-[458.31px] top-[36.22px] absolute text-center justify-center text-[#E31E24] text-3xl font-semibold leading-[51.20px]">
          Or Choose Your Preferred Service
        </h2>

        {/* Subtitle - Increased by 1px (14px -> 15px) */}
        <p className="left-1/2 -translate-x-1/2 top-[83.19px] absolute text-center whitespace-nowrap text-[#666666] text-[15px] italic font-normal leading-6">
          Prices, offers, and delivery times may vary on partner platforms.
        </p>

        {/* Country Selector Header Divider */}
        <div className="w-[1360px] h-14 left-[40px] top-[125.22px] absolute border-b-2 border-[#E5E5E5] flex justify-center">
          <div className="h-7 text-center whitespace-nowrap text-[#E31E24] text-2xl font-semibold leading-9">
            United States
          </div>
        </div>

        {/* Partner Cards */}
        {partnerCards.map((card) => (
          <div
            key={card.name}
            className={`w-[433.33px] h-56 ${card.leftPos} top-[202.22px] absolute bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] border-l-4 ${card.borderColor}`}
          >
            {/* Service Logo/Icon Image */}
            <div className={`w-12 h-12 left-[34px] top-[32.29px] absolute ${card.iconBg} rounded-xl flex items-center justify-center p-2`}>
              <Image
                src={card.iconImg}
                alt={`${card.name} logo`}
                width={28}
                height={28}
                className="object-contain"
              />
            </div>

            {/* Service Name */}
            <div className="h-7 left-[99px] top-[30px] absolute justify-center text-[#333333] text-lg font-bold leading-7">
              {card.name}
            </div>

            {/* Availability */}
            <div className="h-4 left-[99px] top-[65.79px] absolute justify-center text-[#666666] text-xs font-normal leading-5">
              {card.availability}
            </div>

            {/* Rating Badge */}
            <div className="w-14 h-[36px] right-[34px] top-[30px] absolute bg-[#FFE4E1] rounded-[20px] flex items-center justify-center">
              <span className="text-[#E31E24] text-sm font-semibold leading-6">
                {card.rating}
              </span>
            </div>

            {/* Feature Pills */}
            <div className="left-[34px] top-[104.59px] absolute flex gap-2">
              {card.tags.map((tag) => (
                <div
                  key={tag}
                  className="px-3 h-8 bg-[#F8F9FA] rounded-2xl flex items-center justify-center"
                >
                  <span className="text-[#666666] text-xs font-medium leading-5">
                    {tag}
                  </span>
                </div>
              ))}
            </div>

            {/* Order Action Button */}
            <button className="w-[365px] h-10 left-[34px] top-[160.78px] absolute bg-[#E31E24] hover:bg-[#E31E24]/90 transition-colors rounded-md flex items-center justify-center cursor-pointer">
              <span className="text-white text-sm font-semibold text-center">
                {card.buttonText}
              </span>
            </button>
          </div>
        ))}

      </div>
    </section>
  );
}