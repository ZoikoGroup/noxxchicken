'use client';

import React, { useState } from 'react';

const regions = [
  {
    id: 'usa-uk-eu',
    label: 'USA/UK/EU',
    title: 'USA/UK/EU Focus',
    description: 'Supplier alignment with existing welfare and packaging standards.',
  },
  {
    id: 'caribbean',
    label: 'Caribbean',
    title: 'Caribbean Focus',
    description: 'Developing sustainable local supplier partnerships and packaging solutions.',
  },
  {
    id: 'global',
    label: 'Global',
    title: 'Global Focus',
    description: 'Standardizing environmental best practices across international locations.',
  },
];

export default function RegionalFocus() {
  const [activeTab, setActiveTab] = useState('usa-uk-eu');

  const currentRegion = regions.find((r) => r.id === activeTab) || regions[0];

  return (
    <section className="w-full bg-[#FFF8F0] py-16 px-4">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-[#E31E24] text-3xl font-semibold text-center font-sans leading-[51.20px] mb-8">
          Regional Focus
        </h2>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          {regions.map((region) => {
            const isActive = activeTab === region.id;
            return (
              <button
                key={region.id}
                onClick={() => setActiveTab(region.id)}
                className={`px-6 py-2.5 rounded-md text-base font-medium font-sans transition-colors ${
                  isActive
                    ? 'bg-[#E31E24] text-white'
                    : 'bg-[#FFF8F0] text-black hover:bg-orange-100'
                }`}
              >
                {region.label}
              </button>
            );
          })}
        </div>

        {/* Content Card */}
        <div className="w-full max-w-[1360px] min-h-[176px] bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] p-8 md:p-10 flex flex-col justify-center">
          <h3 className="text-[#333333] text-2xl font-semibold leading-9 mb-3">
            {currentRegion.title}
          </h3>
          <p className="text-[#333333] text-base font-normal leading-6">
            {currentRegion.description}
          </p>
        </div>
      </div>
    </section>
  );
}