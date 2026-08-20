import React from 'react';
import Image from 'next/image';

interface Pillar {
  id: string;
  iconSrc: string;
  iconAlt: string;
  title: string;
  points: React.ReactNode[];
  shortTerm: string;
  longTerm: string;
}

const pillars: Pillar[] = [
  {
    id: 'farming',
    iconSrc: '/plant.png',
    iconAlt: 'Better Farming & Sourcing Icon',
    title: 'Better Farming & Sourcing',
    points: [
      <>Humane animal welfare standards (100%<br />cage-free target by 2028)</>,
      <>Partnerships with sustainable farms in the<br />USA, UK, Africa, and Caribbean</>,
      <>Traceability via QR code on select meals<br />(pilot program)</>,
    ],
    shortTerm: '50% cage-free by 2026',
    longTerm: '100% cage-free by 2028',
  },
  {
    id: 'packaging',
    iconSrc: '/box.png',
    iconAlt: 'Packaging & Waste Icon',
    title: 'Packaging & Waste',
    points: [
      <>Roadmap to 100% recyclable or compostable<br />packaging by 2028</>,
      <>Pilot refillable drink cup scheme in select<br />cities</>,
      <>Commitment: 30% packaging reduction by<br />2026</>,
    ],
    shortTerm: '30% reduction by 2026',
    longTerm: '100% sustainable by 2028',
  },
  {
    id: 'energy',
    iconSrc: '/spark.png',
    iconAlt: 'Energy & Climate Icon',
    title: 'Energy & Climate',
    points: [
      <>Target: 50% of restaurants powered by<br />renewable energy by 2030</>,
      <>&quot;Zero Waste Kitchen&quot; pilots reducing food<br />waste &rarr; redistributed via Zoiko Foundation</>,
      <>Energy efficiency upgrades across all<br />locations</>,
    ],
    shortTerm: '25% renewable by 2027',
    longTerm: '50% renewable by 2030',
  },
];

export default function PlanetPromise() {
  return (
    <section className="w-full bg-white py-16 px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Header Title */}
        <h2 className="text-[#333333] text-3xl font-semibold text-center leading-10">
          Our Planet Promise
        </h2>

        {/* Subtitle */}
        <p className="mt-2 text-[#666666] text-lg font-normal text-center max-w-[750px] leading-7">
          Three pillars guide our commitment to sustainability and responsible business practices.
        </p>

        {/* 3 Pillar Cards */}
        <div className="mt-12 w-full grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1360px]">
          {pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-[#FFF8F0] rounded-2xl p-8 flex flex-col justify-between shadow-sm min-h-[524px]"
            >
              <div>
                {/* Icon */}
                <div className="flex justify-center items-center h-20 mb-2">
                  <Image
                    src={pillar.iconSrc}
                    alt={pillar.iconAlt}
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>

                {/* Card Title */}
                <h3 className="text-[#28A745] text-2xl font-bold text-center leading-8 mb-6">
                  {pillar.title}
                </h3>

                {/* Bullet Points with exact Figma <br /> breaks */}
                <ul className="space-y-4">
                  {pillar.points.map((point, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="shrink-0 mt-1 relative w-5 h-5">
                        <Image
                          src="/green.png"
                          alt="Checkmark"
                          width={20}
                          height={20}
                          className="object-contain"
                        />
                      </div>
                      <span className="text-[#666666] text-base font-normal leading-6">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer Metrics */}
              <div className="pt-5 mt-8 border-t border-[#E5E5E5] space-y-3">
                <div className="flex items-center justify-between text-base">
                  <span className="text-[#666666] font-semibold">Short-term:</span>
                  <span className="text-[#28A745] font-semibold">{pillar.shortTerm}</span>
                </div>
                <div className="flex items-center justify-between text-base">
                  <span className="text-[#666666] font-semibold">Long-term:</span>
                  <span className="text-[#28A745] font-semibold">{pillar.longTerm}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}