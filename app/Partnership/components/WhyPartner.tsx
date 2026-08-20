import React from 'react';
import Image from 'next/image';

interface FeatureCardProps {
  iconSrc: string;
  title: string;
  description: string;
}

const features: FeatureCardProps[] = [
  {
    iconSrc: '/01.png',
    title: 'Startup Advantage',
    description: 'Be part of a fast-scaling brand early in its growth journey.',
  },
  {
    iconSrc: '/02.png',
    title: 'Ecosystem Support',
    description: 'Backed by Zoiko Foods Corp. established supply chain network.',
  },
  {
    iconSrc: '/03.png',
    title: 'Revenue Opportunities',
    description: 'Shared growth via co-branded campaigns and collaborative sales initiatives.',
  },
  {
    iconSrc: '/04.png',
    title: 'Cultural Differentiation',
    description: 'Caribbean-rooted brand with authentic global momentum and appeal.',
  },
  {
    iconSrc: '/05.png',
    title: 'Flexibility',
    description: 'Lean, adaptable partnership models that grow with your business.',
  },
];

export default function WhyPartner() {
  return (
    <section className="w-full bg-[#FFF8F0] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-[#E31E24] text-center mb-12">
          Why Partner With Noxx?
        </h2>

        {/* Feature Cards Grid/Flex (Gap increased to 34px) */}
        <div className="flex flex-wrap justify-center gap-[34px] w-full max-w-[1040px]">
          {features.map((feature, index) => (
            <div
              key={index}
              /* Card Container Padding increased to 34px (p-[34px]) */
              className="w-full sm:w-[320px] min-h-[270px] bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] p-[34px] flex flex-col items-center text-center justify-center transition-transform hover:-translate-y-1 duration-200"
            >
              {/* Icon Container - 40px x 40px */}
              <div className="w-10 h-10 flex items-center justify-center relative shrink-0">
                <Image
                  src={feature.iconSrc}
                  alt={feature.title}
                  width={40}
                  height={40}
                  className="w-10 h-10 object-contain"
                />
              </div>

              {/* Card Title */}
              <h3 className="mt-[22px] text-2xl font-semibold text-[#333333] leading-tight">
                {feature.title}
              </h3>

              {/* Card Description */}
              <p className="mt-2 text-base font-normal text-[#333333]/90 leading-6 max-w-[260px]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}