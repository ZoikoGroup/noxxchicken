'use client';

import React from 'react';
import Image from 'next/image';

export default function PickupSection() {
  return (
    <section className="w-full h-[497.17px] relative bg-[#FFF8F0] font-sans overflow-hidden">
      
      {/* Centered Content Frame */}
      <div className="w-[1440px] max-w-full h-full mx-auto relative">
        
        {/* Prefer Pickup? Heading */}
        <h2 className="w-[224px] h-10 left-[371px] top-[86px] absolute text-center justify-center text-[#E31E24] text-3xl font-semibold leading-[51.20px]">
          Prefer Pickup?
        </h2>

        {/* Subtitle - Single Line */}
        <p className="left-[271px] top-[161.19px] absolute text-[#333333] text-base font-normal leading-6 whitespace-nowrap">
          Order online and skip the wait at any Noxx Chicken location.
        </p>

        {/* Feature 1: Skip the Line (alarm.png) */}
        <div className="left-[393px] top-[215.19px] absolute flex items-center gap-2">
          <Image src="/alarm.png" alt="Alarm icon" width={20} height={20} className="object-contain" />
          <span className="text-[#333333] text-base font-normal leading-6 ml-1">
            Skip the Line
          </span>
        </div>

        {/* Feature 2: Order Ready When You Arrive (target.png) */}
        <div className="left-[393px] top-[258.98px] absolute flex items-center gap-2">
          <Image src="/target.png" alt="Target icon" width={20} height={20} className="object-contain" />
          <span className="text-[#333333] text-base font-normal leading-6 ml-1">
            Order Ready When You Arrive
          </span>
        </div>

        {/* Feature 3: Still Earn Rewards (star.png) */}
        <div className="left-[393px] top-[302.78px] absolute flex items-center gap-2">
          <Image src="/star.png" alt="Star icon" width={20} height={20} className="object-contain" />
          <span className="text-[#333333] text-base font-normal leading-6 ml-1">
            Still Earn Rewards
          </span>
        </div>

        {/* CTA Button: Find a Noxx Near You */}
        <button className="w-[240px] h-[56px] left-[371px] top-[361.58px] absolute bg-[#E31E24] rounded-lg flex items-center justify-center gap-2 hover:opacity-95 transition-opacity cursor-pointer">
          <span className="text-white text-base font-bold">📍</span>
          <span className="text-white text-base font-semibold leading-6">
            Find a Noxx Near You
          </span>
        </button>

        {/* Store Pickup Card Container */}
        <div className="w-[384px] h-[144px] left-[966.66px] top-[179.09px] absolute bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] border-l-4 border-[#28A745]">
          
          {/* Store Name */}
          <div className="w-[160px] h-5 left-[112px] top-[32px] absolute text-center justify-center text-[#333333] text-base font-bold leading-6">
            Noxx Chicken Store
          </div>

          {/* Pickup Ready Pill Badge */}
          <div className="w-[316px] h-10 left-[34px] top-[70.60px] absolute bg-[#D4EDDA] rounded-[20px] flex items-center justify-center">
            <span className="text-[#155724] text-sm font-semibold leading-6 text-center">
              Pickup Ready
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}