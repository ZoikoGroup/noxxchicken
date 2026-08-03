import React from 'react';

interface StatItem {
  value: string;
  label: string;
}

const statsData: StatItem[] = [
  {
    value: '100%',
    label: 'Franchisees Trained',
  },
  {
    value: '100%',
    label: 'Code Compliance',
  },
  {
    value: '0',
    label: 'Ethics Violations',
  },
];

export default function GovernanceStats() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] py-12 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif]">
      <div className="max-w-[1440px] mx-auto flex items-center justify-center">
        
        {/* 3 Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full max-w-[1000px] text-center">
          {statsData.map((stat, index) => (
            <div key={index} className="flex flex-col items-center justify-center gap-1.5">
              {/* Stat Value */}
              <span className="text-[#FFFFFF] text-4xl font-bold leading-[57.60px]">
                {stat.value}
              </span>

              {/* Stat Label */}
              <span className="text-[#FFFFFF]/90 text-base font-semibold uppercase leading-5 tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}