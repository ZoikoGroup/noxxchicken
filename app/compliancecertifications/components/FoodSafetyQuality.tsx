import React from 'react';
import Image from 'next/image';

const topCards = [
  {
    icon: '/search.png',
    title: 'HACCP',
    description: (
      <>
        <span className="font-bold">Hazard Analysis &amp; Critical Control<br />Points:</span>
        {' '}Our kitchens and supply<br />chain follow HACCP principles to<br />minimize food safety risks.
      </>
    ),
    bg: 'bg-white',
    outline: 'outline-neutral-100',
  },
  {
    icon: '/bluetick.png',
    title: 'FDA / USDA (USA)',
    description: (
      <>
        Compliant with U.S. food safety<br />
        and poultry standards.
      </>
    ),
    bg: 'bg-white',
    outline: 'outline-neutral-100',
  },
  {
    icon: '/f1.png',
    title: 'FSA / EFSA (UK & EU)',
    description: (
      <>
        Aligning with UK Food Standards<br />
        Agency and European Food Safety<br />
        Authority guidelines.
      </>
    ),
    bg: 'bg-white',
    outline: 'outline-neutral-100',
  },
];

const bottomCards = [
  {
    icon: '/target.png',
    title: 'BRCGS',
    description: (
      <>
        <span className="font-bold">
          Brand Reputation Compliance<br />
          Global Standard:
        </span>
        {' '}Target certification in Phase 2 as<br />
        international footprint expands.
      </>
    ),
    bg: 'bg-[#FFF8F0]',
    outline: 'outline-[#FCAF17]',
    badge: 'Target',
  },
  {
    icon: '/f2.png',
    title: 'CARICOM / Caribbean',
    description: (
      <>
        Caribbean food safety regulations<br />
        applied in our Caribbean markets.
      </>
    ),
    bg: 'bg-white',
    outline: 'outline-neutral-100',
  },
];

export default function FoodSafetyQuality() {
  return (
    <section className="w-full bg-[#FFFAE8] py-14">
      <div className="max-w-[1360px] mx-auto px-10">
        <h2 className="text-[#E31E24] text-3xl font-semibold font-['Inter'] leading-[51.20px] text-center mb-10">
          Food Safety &amp; Quality
        </h2>

        <div className="flex flex-wrap justify-center gap-[30px] mb-[50px]">
          {topCards.map((card, i) => (
            <div
              key={i}
              className={`${card.bg} rounded-xl outline outline-2 outline-offset-[-2px] ${card.outline} p-8 flex flex-col gap-4 w-[336px] h-[250px] relative`}
            >
              <Image
                src={card.icon}
                alt={card.title}
                width={32}
                height={32}
                className="w-8 h-8 object-contain"
              />

              <h3 className="text-[#E31E24] text-2xl font-bold font-['Inter'] leading-9">
                {card.title}
              </h3>

              <p className="text-[#333333] text-base font-['Inter'] leading-6">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-[30px]">
          {bottomCards.map((card, i) => (
            <div
              key={i}
              className={`${card.bg} rounded-xl outline outline-2 outline-offset-[-2px] ${card.outline} p-8 flex flex-col gap-4 w-[336px] h-[250px] relative`}
            >
              {card.badge && (
                <span className="absolute top-3.5 right-3.5 bg-[#FF8C00] text-white text-xs font-semibold font-['Inter'] uppercase leading-4 px-4 py-1 rounded-xl">
                  {card.badge}
                </span>
              )}

              <Image
                src={card.icon}
                alt={card.title}
                width={32}
                height={32}
                className="w-8 h-8 object-contain"
              />

              <h3 className="text-[#E31E24] text-2xl font-bold font-['Inter'] leading-9">
                {card.title}
              </h3>

              <p className="text-[#333333] text-base font-['Inter'] leading-6">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
