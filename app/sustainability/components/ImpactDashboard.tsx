import React from 'react';
import Image from 'next/image';

interface StatCard {
  id: string;
  iconSrc: string;
  iconAlt: string;
  stat: string;
  description: string;
  progressPercent: number;
  progressLabel: string;
}

const stats: StatCard[] = [
  {
    id: 'meals',
    iconSrc: '/chickk.png',
    iconAlt: 'Chicken Icon',
    stat: '250,000+',
    description: 'Meals with cage-free chicken served to date',
    progressPercent: 35,
    progressLabel: '35% of total meals',
  },
  {
    id: 'packaging',
    iconSrc: '/box.png',
    iconAlt: 'Packaging Icon',
    stat: '15,000 lbs',
    description: 'Packaging saved through reduction initiatives',
    progressPercent: 22,
    progressLabel: '22% reduction achieved',
  },
  {
    id: 'energy',
    iconSrc: '/spark.png',
    iconAlt: 'Energy Icon',
    stat: '12%',
    description: 'Energy savings in pilot locations',
    progressPercent: 12,
    progressLabel: 'Pilot program active',
  },
];

export default function ImpactDashboard() {
  return (
    <section className="w-full bg-[#FFF8F0] pt-[57px] pb-[72px] px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Header Title */}
        <h2 className="text-[#333333] text-[32px] font-semibold text-center leading-[40px]">
          Impact Dashboard
        </h2>

        {/* Subtitle */}
        <p className="mt-[10px] text-[#666666] text-lg font-normal text-center max-w-[510px] leading-7">
          Track our progress with real data and transparent reporting.
        </p>

        {/* 3 Stat Cards Grid (80px gap between cards in desktop view) */}
        <div className="mt-[34px] w-full grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-[80px] max-w-[1312px] justify-center">
          {stats.map((item) => (
            <div
              key={item.id}
              className="w-full max-w-[384px] h-[320px] mx-auto bg-white rounded-2xl pt-[32px] pb-[46px] px-[32px] flex flex-col items-center text-center shadow-[0px_4px_16px_0px_rgba(0,0,0,0.10)]"
            >
              {/* 1. Icon (48px height) */}
              <div className="h-[48px] w-[48px] flex items-center justify-center shrink-0">
                <Image
                  src={item.iconSrc}
                  alt={item.iconAlt}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>

              {/* 2. Stat Number (24px gap below icon) */}
              <span className="text-[#3FB057] text-[36px] font-bold leading-[40px] mt-[24px] shrink-0">
                {item.stat}
              </span>

              {/* 3. Description (16px gap below stat number, strict 1-line fit) */}
              <p className="text-[#666666] text-base font-normal leading-[24px] mt-[16px] w-[320px] text-center whitespace-nowrap overflow-hidden text-ellipsis shrink-0">
                {item.description}
              </p>

              {/* 4. Progress Bar (20px gap below description) */}
              <div className="w-[320px] h-[8px] bg-[#FFF8F0] rounded-sm overflow-hidden mt-[20px] shrink-0">
                <div
                  className="h-full bg-gradient-to-r from-green-600 to-emerald-400 rounded-sm transition-all duration-500"
                  style={{ width: `${item.progressPercent}%` }}
                />
              </div>

              {/* 5. Progress Label (10px gap below bar) */}
              <span className="text-[#666666] text-sm font-semibold leading-[20px] mt-[10px] shrink-0">
                {item.progressLabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}