import React from 'react';

const cards = [
  {
    icon: '📦',
    title: 'Sustainable Packaging',
    boldText: '',
    normalText: 'Transitioning toward recyclable and eco-friendly solutions.',
    bg: 'bg-white',
    outline: 'outline-neutral-200',
    outlineType: 'outline-1',
  },
  {
    icon: '🌍',
    title: 'Local Environmental Health Compliance',
    boldText: '',
    normalText: 'Meeting waste, water, and emissions regulations in each market.',
    bg: 'bg-white',
    outline: 'outline-neutral-200',
    outlineType: 'outline-1',
  },
  {
    icon: '🎯',
    title: 'ISO 14001',
    boldText: 'Environmental Management: ',
    normalText: 'Target certification in upcoming growth phases.',
    bg: 'bg-[#FFF8F0]',
    outline: 'outline-[#FCAF17]',
    outlineType: 'outline-2',
    badge: 'Target',
  },
  {
    icon: '🌱',
    title: 'Responsible Sourcing',
    boldText: '',
    normalText: 'Preference for suppliers following sustainable farming and poultry practices.',
    bg: 'bg-white',
    outline: 'outline-neutral-200',
    outlineType: 'outline-1',
  },
];

export default function EnvironmentalSustainability() {
  return (
    <section className="w-full bg-[#FFFAE8] py-14">
      <div className="max-w-[1360px] mx-auto px-10">
        <h2 className="text-[#E31E24] text-3xl font-semibold font-['Inter'] leading-[51.20px] text-center mb-10">
          Environmental &amp; Sustainability Standards
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[960px] mx-auto">
          {cards.map((card, i) => (
            <div
              key={i}
              className={`${card.bg} rounded-xl ${card.outlineType} outline-offset-[-2px] ${card.outline} p-8 flex flex-col gap-4 w-[384px] h-[272px] relative`}
            >
              {card.badge && (
                <span className="absolute top-3.5 right-3.5 bg-[#FCAF17] text-white text-xs font-semibold font-['Inter'] uppercase leading-4 px-4 py-1 rounded-xl">
                  {card.badge}
                </span>
              )}
              <span className="text-[#E31E24] text-5xl font-normal font-['Inter'] leading-[64px]">
                {card.icon}
              </span>
              <h3 className="text-[#E31E24] text-2xl font-bold font-['Inter'] leading-9">
                {card.title}
              </h3>
              <p className="text-[#333333] text-base font-['Inter'] leading-6">
                {card.boldText && (
                  <span className="font-bold">{card.boldText}</span>
                )}
                {card.normalText}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
