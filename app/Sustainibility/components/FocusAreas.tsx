import React from 'react';
import Image from 'next/image';

const focusAreasData = [
  {
    iconSrc: '/box.png',
    title: 'Packaging',
    description: 'Introducing compostable containers\nin select markets.',
  },
  {
    iconSrc: '/wheat.png',
    title: 'Sourcing',
    description: 'Working with suppliers who value\nresponsible farming and fair labor.',
  },
  {
    iconSrc: '/spark.png',
    title: 'Energy Efficiency',
    description: 'Testing energy-saving equipment in\nnew stores.',
  },
  {
    iconSrc: '/hand.png',
    title: 'Community Impact',
    description: 'Donating surplus food to local\nkitchens and charities.',
  },
];

export default function FocusAreas() {
  return (
    <section className="w-full bg-white py-12 px-4">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-[#E31E24] text-3xl font-semibold text-center font-sans leading-[51.20px] mb-8">
          Our Focus Areas
        </h2>

        {/* Focus Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-[1360px] justify-items-center">
          {focusAreasData.map((area, index) => (
            <div
              key={index}
              className="w-full max-w-[320px] h-[288px] bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] flex flex-col items-center justify-start pt-10 px-6 text-center"
            >
              {/* Image Icon */}
              <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
                <Image
                  src={area.iconSrc}
                  alt={area.title}
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-[#333333] text-2xl font-semibold leading-9 mb-2">
                {area.title}
              </h3>

              {/* Description */}
              <p className="text-[#333333] text-base font-normal leading-6 whitespace-pre-line">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}