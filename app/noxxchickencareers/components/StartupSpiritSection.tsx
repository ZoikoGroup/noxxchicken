import React from 'react';
import Image from 'next/image';

interface ValueCard {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: React.ReactNode;
  description: React.ReactNode;
}

const valuesData: ValueCard[] = [
  {
    id: 'global-reach',
    imageSrc: '/0.png',
    imageAlt: 'Growth with Global Reach',
    title: (
      <>
        Growth with Global<br />Reach
      </>
    ),
    description: (
      <>
        Expand your career across<br />continents as we grow our global<br />footprint.
      </>
    ),
  },
  {
    id: 'academy',
    imageSrc: '/00.png',
    imageAlt: 'Training at Noxx Academy',
    title: (
      <>
        Training at Noxx<br />Academy
      </>
    ),
    description: (
      <>
        Comprehensive training programs to<br />develop your skills and advance your<br />career.
      </>
    ),
  },
  {
    id: 'ideas',
    imageSrc: '/x.png',
    imageAlt: 'Ideas Welcome',
    title: (
      <>
        Ideas Welcome —<br />Every Voice Matters
      </>
    ),
    description: (
      <>
        Your innovative ideas shape our<br />future. We listen, we act, we grow<br />together.
      </>
    ),
  },
  {
    id: 'promotions',
    imageSrc: '/y.png',
    imageAlt: 'Promotions from Within',
    title: (
      <>
        Promotions from<br />Within
      </>
    ),
    description: (
      <>
        We believe in growing our people.<br />Most leadership positions are filled<br />internally.
      </>
    ),
  },
  {
    id: 'community',
    imageSrc: '/z.png',
    imageAlt: 'Community First - Zoiko Foundation',
    title: (
      <>
        Community First — via<br />Zoiko Foundation
      </>
    ),
    description: (
      <>
        Make a difference beyond work<br />through our community impact<br />initiatives.
      </>
    ),
  },
];

export const StartupSpiritSection: React.FC = () => {
  return (
    <section className="w-full bg-[#FFF8F0] py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <div className="max-w-[1200px] w-full mx-auto flex flex-col items-center">
        {/* Section Title */}
        <h2 className="text-center text-[#E31E24] text-2xl sm:text-3xl font-semibold                        leading-10 mb-12">
          A Startup Spirit. A Global Future.
        </h2>

        {/* First Row: 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center w-full mb-8">
          {valuesData.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="w-full max-w-[320px] bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#EFEFEF] py-9 px-6 flex flex-col items-center justify-start shadow-sm transition-transform hover:-translate-y-1"
            >
              {/* Image Icon with clean Figma gap */}
              <div className="w-12 h-12 relative mb-6 flex items-center justify-center">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-[#E31E24] text-xl font-bold                        leading-7 text-center min-h-[56px] flex items-center justify-center mb-4">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-[#666666] text-sm font-normal                        leading-5 text-center">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Second Row: Centered 2 Cards */}
        <div className="flex flex-wrap justify-center gap-8 w-full">
          {valuesData.slice(3, 5).map((item) => (
            <div
              key={item.id}
              className="w-full max-w-[320px] bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#EFEFEF] py-9 px-6 flex flex-col items-center justify-start shadow-sm transition-transform hover:-translate-y-1"
            >
              {/* Image Icon */}
              <div className="w-12 h-12 relative mb-6 flex items-center justify-center">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-[#E31E24] text-xl font-bold                        leading-7 text-center min-h-[56px] flex items-center justify-center mb-4">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-[#666666] text-sm font-normal                        leading-5 text-center">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StartupSpiritSection;