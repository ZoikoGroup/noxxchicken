// components/LocationSearchSection.tsx
'use client';

import React, { useState } from 'react';

interface Location {
  id: string;
  name: string;
  address: string;
  hours: string;
  services: string[];
  prepTime: string;
}

const locationsData: Location[] = [
  {
    id: 'downtown',
    name: 'Noxx Chicken - Downtown',
    address: '123 Main Street, New York, NY 10001',
    hours: 'Open: 11:00 AM - 10:00 PM',
    services: ['🚶 Pickup', '🚗 Drive-Thru', '🛵 Delivery'],
    prepTime: 'Ready in 15 min',
  },
  {
    id: 'midtown',
    name: 'Noxx Chicken - Midtown',
    address: '456 Broadway Ave, New York, NY 10018',
    hours: 'Open: 10:30 AM - 11:00 PM',
    services: ['🚶 Pickup', '🛵 Delivery'],
    prepTime: 'Ready in 12 min',
  },
  {
    id: 'brooklyn',
    name: 'Noxx Chicken - Brooklyn',
    address: '789 Atlantic Avenue, Brooklyn, NY 11238',
    hours: 'Open: 11:00 AM - 10:30 PM',
    services: ['🚶 Pickup', '🚗 Drive-Thru', '🛵 Delivery'],
    prepTime: 'Ready in 18 min',
  },
];

export default function LocationSearchSection() {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  return (
    <section className="w-full bg-[#FFF8F0] py-16 px-4 md:px-8 font-sans">
      <div className="max-w-[1000px] mx-auto flex flex-col items-center gap-8">
        {/* Section Heading */}
        <h2 className="text-3xl font-semibold text-zinc-800 text-center leading-10">
          Find Your Nearest Noxx Chicken
        </h2>

        {/* Search Bar & Buttons */}
        <div className="w-full flex flex-col md:flex-row items-center gap-3">
          <div className="w-full md:flex-1 h-14 bg-white rounded-xl border-2 border-neutral-200 px-5 flex items-center shadow-sm">
            <input
              type="text"
              placeholder="Enter your ZIP code or postcode"
              className="w-full bg-transparent text-base font-normal text-zinc-800 placeholder-neutral-500 focus:outline-none"
            />
          </div>

          <div className="w-full md:w-auto flex items-center gap-3">
            <button className="flex-1 md:flex-none h-14 px-6 bg-[#E31E24] text-white text-base font-semibold rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center whitespace-nowrap">
              Find Locations
            </button>
            <button className="flex-1 md:flex-none h-14 px-6 bg-[#FF8C00] text-white text-base font-semibold rounded-lg hover:bg-amber-600 transition-colors flex items-center justify-center whitespace-nowrap">
              📍 Use My Location
            </button>
          </div>
        </div>

        {/* Locations Card Container */}
        <div className="w-full bg-white rounded-2xl shadow-[0px_4px_16px_0px_rgba(0,0,0,0.10)] p-6 md:p-8 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-zinc-800 leading-8">
              Nearby Locations
            </h3>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 text-sm font-semibold rounded-lg border-2 transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[#E31E24] border-[#E31E24] text-white'
                    : 'bg-white border-[#E31E24] text-[#E31E24]'
                }`}
              >
                List
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`px-4 py-2 text-sm font-semibold rounded-lg border-2 transition-colors ${
                  viewMode === 'map'
                    ? 'bg-[#E31E24] border-[#E31E24] text-white'
                    : 'bg-white border-[#E31E24] text-[#E31E24]'
                }`}
              >
                Map
              </button>
            </div>
          </div>

          {/* Locations List */}
          <div className="flex flex-col gap-4">
            {locationsData.map((location) => (
              <div
                key={location.id}
                className="w-full rounded-xl border border-neutral-100 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition-shadow bg-white"
              >
                {/* Location Info */}
                <div className="flex flex-col gap-1.5">
                  <h4 className="text-2xl font-bold text-[#E31E24] leading-8">
                    {location.name}
                  </h4>
                  <p className="text-base text-stone-500 font-normal leading-6">
                    {location.address}
                  </p>
                  <p className="text-base text-stone-500 font-normal leading-6">
                    {location.hours}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-stone-500 leading-6">
                    {location.services.map((service, idx) => (
                      <span key={idx}>{service}</span>
                    ))}
                  </div>
                </div>

                {/* Order Action & Prep Time (Shifted slightly to the left via items-center / pr-2) */}
                <div className="flex flex-col items-start md:items-center gap-2 justify-center shrink-0 md:pr-2">
                  <button className="h-11 px-6 bg-[#E31E24] text-white text-base font-semibold rounded-lg hover:bg-red-700 transition-colors w-full md:w-auto">
                    Start Order
                  </button>
                  <span className="text-sm font-semibold text-stone-500 leading-6 text-center">
                    {location.prepTime}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}