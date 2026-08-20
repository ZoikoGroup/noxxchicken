'use client';

import React from 'react';

const packages = [
  {
    title: 'Party Feast Bundle',
    serves: 'Serves 15-20 people',
    badgeText: 'Party Spread',
    isPopular: true,
    price: '£149.99',
    pricePerPerson: '£7.50 per person',
    includes: [
      'Mixed Ginger Wings (40 pieces)',
      'Fusion Wrap Selection (20 halves)',
      'Spiced Fries (4 large portions)',
      'Dipping Sauces (6 varieties)',
      'Fresh Coleslaw',
    ],
  },
  {
    title: 'Corporate Fuel Bundle',
    serves: 'Serves 25-40 people',
    badgeText: 'Business Lunch',
    isPopular: false,
    price: '£279.99',
    pricePerPerson: '£8.75 per person',
    includes: [
      'Gourmet Wrap Platters (30 pieces)',
      'Premium Chicken Selections',
      'Executive Salad Bowls',
      'Artisan Sides',
      'Beverages & Desserts',
    ],
  },
  {
    title: 'Family Celebration Bundle',
    serves: 'Serves 10-15 people',
    badgeText: 'Family Feast',
    isPopular: false,
    price: '£99.99',
    pricePerPerson: '£7.69 per person',
    includes: [
      'Family-Style Chicken Platters',
      'Kid-Friendly Options',
      'Sharing Sides & Bowls',
      'Sweet Treats',
      'Celebration Extras',
    ],
  },
];

export default function PopularCateringPackages() {
  return (
    <section className="w-full py-12 px-4 md:px-8 font-['Inter',sans-serif]">
      {/* Section Title */}
      <h2 className="text-[#333333] text-3xl font-semibold leading-10 text-center mb-10">
        Popular Catering Packages
      </h2>

      {/* Packages Grid */}
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
        {packages.map((pkg, index) => (
          <div
            key={index}
            className={`relative bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] overflow-hidden flex flex-col justify-between ${
              pkg.isPopular ? 'border-t-[5px] border-[#E31E24]' : ''
            }`}
          >
            {/* Most Popular Badge */}
            {pkg.isPopular && (
              <div className="absolute top-4 right-4 bg-[#E31E24] text-white text-xs font-semibold px-3 py-1 rounded-2xl z-10 leading-5">
                🔥 Most Popular
              </div>
            )}

            <div>
              {/* Header Information */}
              <div className="p-6 pb-4">
                <h3 className="text-[#333333] text-2xl font-bold leading-8 mb-1">
                  {pkg.title}
                </h3>
                <p className="text-[#666666] text-sm font-normal leading-6">
                  {pkg.serves}
                </p>
              </div>

              {/* Banner Area */}
              <div className="w-full h-44 bg-gradient-to-r from-amber-500 to-amber-500 flex items-center justify-center">
                <span className="text-white text-lg font-semibold leading-7">
                  {pkg.badgeText}
                </span>
              </div>

              {/* Features List */}
              <div className="p-6">
                <h4 className="text-[#333333] text-base font-semibold leading-6 mb-3">
                  Includes:
                </h4>
                <ul className="space-y-2">
                  {pkg.includes.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2">
                      <span className="text-[#E31E24] text-sm font-bold leading-6 shrink-0">
                        ✓
                      </span>
                      {/* Darkened item text using Figma #333333 color */}
                      <span className="text-[#333333] text-sm font-medium leading-6">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pricing & Actions */}
            <div className="p-6 pt-0 text-center">
              <div className="text-[#E31E24] text-2xl font-bold leading-10 mb-0.5">
                {pkg.price}
              </div>
              <div className="text-[#666666] text-sm font-normal leading-6 mb-6">
                {pkg.pricePerPerson}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="flex-1 h-12 bg-[#E31E24] hover:bg-[#c9181d] active:bg-[#b01318] text-white text-base font-semibold rounded-md transition-colors"
                >
                  Order Now
                </button>
                <button
                  type="button"
                  className="flex-1 h-12 border-2 border-[#E31E24] text-[#E31E24] hover:bg-red-50 text-base font-semibold rounded-md transition-colors"
                >
                  Customize
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}