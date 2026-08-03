import React from 'react';

interface BenefitCard {
  icon: string;
  title: string;
  description: string;
}

const benefits: BenefitCard[] = [
  {
    icon: '🌴', 
    title: 'Caribbean-Inspired\nHeritage',
    description: 'Authentic flavors rooted in Caribbean culinary traditions, bringing bold spices and cooking techniques to global markets.',
  },
  {
    icon: '🤝', 
    title: 'Community\nEngagement',
    description: 'Supporting youth programs, food donations, and cultural events across UK and Caribbean communities.',
  },
  {
    icon: '♻️', 
    title: 'Sustainability\nCommitment',
    description: 'Leading change in packaging innovation and responsible sourcing practices across all markets.',
  },
  {
    icon: '📱', 
    title: 'Digital\nInnovation',
    description: 'Cutting-edge rewards program, mobile app, and delivery integration for modern consumers.',
  },
];

export default function WhyNoxxMatters() {
  return (
    <section className="w-full bg-[#FFF8F0] py-16 px-4 md:py-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading - Centered */}
        <h2 className="text-center text-[#E31E24] text-3xl font-semibold font-sans mb-12 tracking-wide">
          Why Noxx Matters
        </h2>

        {/* Responsive Flex Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="w-full max-w-[288px] h-[320px] bg-white rounded-xl p-6 flex flex-col items-center justify-start shadow-[0px_5px_20px_0px_rgba(0,0,0,0.06)] border border-gray-100/40 hover:shadow-[0px_8px_25px_0px_rgba(0,0,0,0.1)] transition-all duration-200"
            >
              {/* Icon Container */}
              <div className="h-16 flex items-center justify-center text-4xl text-[#F25711]">
                {benefit.icon}
              </div>

              {/* Card Title - Centered */}
              <h3 className="mt-4 text-zinc-800 text-xl font-semibold font-sans text-center whitespace-pre-line leading-7 min-h-[56px] flex items-center justify-center">
                {benefit.title}
              </h3>

              {/* Card Description - Centered */}
              <p className="mt-4 text-zinc-600 text-sm font-normal font-sans text-center leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
