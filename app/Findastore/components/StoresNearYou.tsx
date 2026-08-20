'use client';

import { useState } from 'react';

interface Store {
  id: string;
  name: string;
  isPopular?: boolean;
  status: 'OPEN' | 'BUSY';
  address: string;
  distance: string;
  rating: string;
  reviewsCount: string;
  waitTime: string;
  services: string[];
  promoTitle: string;
  promoText: string;
  primaryAction: string;
  secondaryAction: string;
  tertiaryAction: string;
}

const STORES: Store[] = [
  {
    id: 'oxford-street',
    name: 'Noxx Chicken Oxford Street',
    isPopular: true,
    status: 'OPEN',
    address: '123 Oxford Street, London W1D 2HG',
    distance: '0.8 miles',
    rating: '4.8',
    reviewsCount: '2,847',
    waitTime: '7 min wait',
    services: ['🚗 Drive-Thru', '🚚 Delivery', '🍽️ Dine-In', '♿ Accessible'],
    promoTitle: "Today's Special:",
    promoText: 'You often order spicy - try our new Ghost Pepper Wrap!',
    primaryAction: 'Order for Pickup',
    secondaryAction: 'Get Directions',
    tertiaryAction: 'Call Store',
  },
  {
    id: 'covent-garden',
    name: 'Noxx Chicken Covent Garden',
    status: 'OPEN',
    address: '45 Long Acre, Covent Garden, London WC2E 9JL',
    distance: '1.2 miles',
    rating: '4.6',
    reviewsCount: '1,532',
    waitTime: '12 min wait',
    services: ['🚚 Delivery', '🍽️ Dine-In', '📶 WiFi'],
    promoTitle: "Chef's Choice:",
    promoText: 'Sweet-Zesty Mango Wrap available now',
    primaryAction: 'Order for Pickup',
    secondaryAction: 'Get Directions',
    tertiaryAction: 'Call Store',
  },
  {
    id: 'camden',
    name: 'Noxx Chicken Camden',
    status: 'BUSY',
    address: '78 Camden High Street, Camden, London NW1 0LT',
    distance: '2.1 miles',
    rating: '4.7',
    reviewsCount: '987',
    waitTime: '18 min wait',
    services: ['🚗 Drive-Thru', '🚚 Delivery', '🍽️ Dine-In', '🎉 Events'],
    promoTitle: 'Catering Available:',
    promoText: 'Closest store with catering service for weekend bookings',
    primaryAction: 'Order for Pickup',
    secondaryAction: 'Get Directions',
    tertiaryAction: 'Book Catering',
  },
];

export default function StoresNearYou() {
  const [sortBy, setSortBy] = useState('distance');

  return (
    <section className="w-full bg-[#FFF8F0] py-12 px-4 sm:px-6 lg:px-12 font-sans">
      <div className="max-w-[1360px] mx-auto flex flex-col gap-8">
        
        {/* Header & Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-[#333333] text-2xl sm:text-3xl font-semibold leading-tight">
            Stores Near You
          </h2>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white text-[#000000] text-sm font-normal py-2.5 px-4 pr-8 rounded-md border-2 border-[#E0E0E0] outline-none cursor-pointer appearance-none shadow-sm hover:border-[#E31E24] transition-colors"
            >
              <option value="distance">Sort by Distance</option>
              <option value="rating">Sort by Rating</option>
              <option value="wait">Sort by Wait Time</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-[#666666]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Store Cards Grid with Equal Heights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {STORES.map((store) => (
            <div key={store.id} className="relative flex flex-col h-full">
              
              {/* Popular Badge Floating Header */}
              {store.isPopular ? (
                <div className="self-center z-10 -mb-3 bg-[#E31E24] text-white text-xs font-semibold px-4 py-1 rounded-full shadow-md flex items-center gap-1">
                  ⭐ Most Popular
                </div>
              ) : (
                /* Empty spacer tag so non-popular cards align top border perfectly */
                <div className="h-4" />
              )}

              {/* Main Card container */}
              <div
                className={`w-full flex-1 bg-white rounded-xl shadow-lg p-6 sm:p-7 flex flex-col gap-3.5 border-t-[5px] transition-all duration-200 hover:shadow-xl ${
                  store.isPopular ? 'border-[#E31E24]' : 'border-transparent'
                }`}
              >
                {/* Title & Status */}
                <div className="flex justify-between items-start gap-3">
                  <h3 className="text-[#333333] text-2xl font-bold leading-8 flex-1">
                    {store.name}
                  </h3>
                  
                  {/* Status Pill */}
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider shrink-0 mt-1 ${
                      store.status === 'OPEN'
                        ? 'bg-[#28A745] text-white'
                        : 'bg-[#FFC107] text-[#333333]'
                    }`}
                  >
                    {store.status}
                  </span>
                </div>

                {/* Address (Gap removed) */}
                <p className="text-[#666666] text-base leading-snug">
                  {store.address}
                </p>

                {/* Metadata Row */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#666666] text-sm leading-6">
                  <span className="font-semibold text-[#333333]">📍 {store.distance}</span>
                  <span>⭐ {store.rating} ({store.reviewsCount})</span>
                  <span>⏱️ {store.waitTime}</span>
                </div>

                {/* Services Badges */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {store.services.map((service, index) => (
                    <span
                      key={index}
                      className="bg-[#EFEFEF] text-[#666666] text-xs font-normal px-3 py-1.5 rounded-xl"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                {/* Promo Banner Box */}
                <div className="bg-[#FFF3E0] border-l-4 border-[#FF8C00] rounded-lg p-3.5 text-sm leading-6 my-1">
                  <span className="text-[#E31E24] font-bold block sm:inline mr-1">
                    {store.promoTitle}
                  </span>
                  <span className="text-[#333333] font-normal">
                    {store.promoText}
                  </span>
                </div>

                {/* Action Buttons Container - pushed to bottom */}
                <div className="mt-auto flex flex-col gap-3 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button className="w-full bg-[#E31E24] hover:bg-[#c8181d] text-white text-base font-semibold py-3 px-4 rounded-md transition-colors text-center shadow-sm">
                      {store.primaryAction}
                    </button>
                    <button className="w-full bg-white hover:bg-red-50 text-[#E31E24] text-base font-semibold py-3 px-4 rounded-md border-2 border-[#E31E24] transition-colors text-center">
                      {store.secondaryAction}
                    </button>
                  </div>

                  <button className="w-full sm:w-auto self-start bg-[#FF8C00] hover:bg-[#e07b00] text-white text-base font-semibold py-2.5 px-6 rounded-md transition-colors text-center shadow-sm">
                    {store.tertiaryAction}
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}