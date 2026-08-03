'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface AllergenCard {
  id: string;
  imageSrc: string;
  title: string;
  description: string;
  foundIn: string;
}

const allergens: AllergenCard[] = [
  {
    id: 'gluten',
    imageSrc: '/wheat.png',
    title: 'Gluten',
    description: 'Contains wheat, barley, rye',
    foundIn: 'Found in: Breaded items, sauces',
  },
  {
    id: 'dairy',
    imageSrc: '/milk.png',
    title: 'Dairy',
    description: 'Milk and dairy products',
    foundIn: 'Found in: Some marinades, dressings',
  },
  {
    id: 'treenuts',
    imageSrc: '/nut.png',
    title: 'Tree Nuts',
    description: 'Almonds, cashews, coconut',
    foundIn: 'Found in: Coconut rice, some sauces',
  },
  {
    id: 'eggs',
    imageSrc: '/egg.png',
    title: 'Eggs',
    description: 'Chicken eggs',
    foundIn: 'Found in: Some breading, mayo-based sauces',
  },
  {
    id: 'shellfish',
    imageSrc: '/fish.png',
    title: 'Shellfish',
    description: 'Shrimp, crab, lobster',
    foundIn: 'May be present in shared facilities',
  },
  {
    id: 'soy',
    imageSrc: '/leaf.png',
    title: 'Soy',
    description: 'Soybeans and soy products',
    foundIn: 'Found in: Marinades, cooking oils',
  },
];

export default function AllergenInformation() {
  const [selectedStandard, setSelectedStandard] = useState<string>('us');

  return (
    <section className="w-full bg-white py-12 px-6 md:px-10">
      <div className="max-w-[1360px] mx-auto space-y-8">
        
        {/* Header & Filter Controls */}
        <div className="text-center space-y-4">
          <h2 className="text-[#E31E24] text-3xl font-semibold leading-[51.20px] font-sans">
            Allergen Information
          </h2>

          {/* Standards Radio Filter Group */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
            
            {/* US Standard Option */}
            <label 
              onClick={() => setSelectedStandard('us')}
              className="flex items-center gap-2 cursor-pointer select-none"
            >
              <div className="relative size-3 rounded-full bg-white border border-[#E31E24] flex items-center justify-center">
                {selectedStandard === 'us' && (
                  <div className="size-2 rounded-full bg-[#E31E24]" />
                )}
              </div>
              <span className="text-[#333333] text-base font-medium leading-6">
                US (FDA 9 Allergens)
              </span>
            </label>

            {/* UK/EU Standard Option */}
            <label 
              onClick={() => setSelectedStandard('uk')}
              className="flex items-center gap-2 cursor-pointer select-none"
            >
              <div className="relative size-3 rounded-full bg-white border border-[#767676] flex items-center justify-center">
                {selectedStandard === 'uk' && (
                  <div className="size-2 rounded-full bg-[#E31E24]" />
                )}
              </div>
              <span className="text-[#333333] text-base font-medium leading-6">
                UK/EU (FSA 14 Allergens)
              </span>
            </label>

            {/* Caribbean Standard Option */}
            <label 
              onClick={() => setSelectedStandard('caribbean')}
              className="flex items-center gap-2 cursor-pointer select-none"
            >
              <div className="relative size-3 rounded-full bg-white border border-[#767676] flex items-center justify-center">
                {selectedStandard === 'caribbean' && (
                  <div className="size-2 rounded-full bg-[#E31E24]" />
                )}
              </div>
              <span className="text-[#333333] text-base font-medium leading-6">
                Caribbean (Simplified)
              </span>
            </label>

          </div>
        </div>

        {/* Allergen Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {allergens.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl h-64 p-6 shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-0.5"
            >
              {/* Image Container */}
              <div className="relative w-12 h-12 flex items-center justify-center">
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>

              {/* Exact 4px top margin (mt-1) below the image */}
              <h3 className="mt-1 text-[#E31E24] text-2xl font-semibold leading-9">
                {item.title}
              </h3>

              <p className="mt-1 text-[#666666] text-base font-normal leading-6">
                {item.description}
              </p>
              <p className="mt-1 text-[#999999] text-xs font-normal leading-5">
                {item.foundIn}
              </p>
            </div>
          ))}
        </div>

        {/* Cross-Contact Notice Banner */}
        <div className="bg-[#FFF3CD] rounded-xl border border-[#FFEAA7] p-6 flex flex-col md:flex-row items-start md:items-center gap-4 shadow-sm">
          {/* Risk Image Icon Container */}
          <div className="relative size-8 shrink-0 flex items-center justify-center">
            <Image
              src="/risk.png"
              alt="Warning Risk Icon"
              width={32}
              height={32}
              className="object-contain"
            />
          </div>

          {/* Text block with exact 4px gap (gap-1) between title and text */}
          <div className="flex flex-col gap-1">
            <h4 className="text-[#856404] text-2xl font-semibold leading-9">
              Cross-Contact Information
            </h4>
            <p className="text-[#856404] text-base font-normal leading-6">
              Cross-contact may occur in shared kitchens. Please inform staff of severe allergies when ordering.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}