import React from 'react';
import Image from 'next/image';

export default function PreviewYourEventSetup() {
  const cards = [
    {
      imageSrc: '/mob.png',
      imageAlt: 'Mobile AR Preview',
      title: 'AR Table Projection',
      description: (
        <>
          Use your phone to see how our catering spread will look on your actual dining
          <br />
          table or venue space.
        </>
      ),
      buttonText: 'Try AR Preview',
      buttonStyle: 'bg-[#FF8C00] hover:bg-[#e07b00] text-white',
    },
    {
      imageSrc: '/glasses.png',
      imageAlt: 'VR Setup Walkthrough',
      title: 'VR Setup Walkthrough',
      description: (
        <>
          Take a virtual tour of how we&apos;ll set up your catering for large venues and
          <br />
          special events.
        </>
      ),
      buttonText: 'Start VR Tour',
      buttonStyle:
        'border-2 border-[#E31E24] text-[#E31E24] hover:bg-[#E31E24] hover:text-white',
    },
  ];

  return (
    <section className="w-full bg-[#FFF8F0] py-[80px] px-4 md:px-8 font-['Inter',sans-serif]">
      <div className="max-w-[1360px] mx-auto">
        {/* Section Title */}
        <h2 className="text-[#333333] text-3xl font-semibold leading-10 text-center mb-[50px]">
          Preview Your Event Setup
        </h2>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-[1280px] mx-auto">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] w-full h-[320px] p-6 flex flex-col items-center text-center justify-between"
            >
              {/* Icon Image */}
              <div className="w-[64px] h-[48px] flex items-center justify-center mt-2">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  width={64}
                  height={48}
                  className="object-contain w-full h-full"
                />
              </div>

              {/* Title & Description with exact line break from Figma */}
              <div className="flex flex-col items-center gap-2">
                <h3 className="text-[#E31E24] text-2xl font-bold leading-8">
                  {card.title}
                </h3>
                <p className="text-[#333333] text-base font-normal leading-6 max-w-[552px]">
                  {card.description}
                </p>
              </div>

              {/* Button */}
              <div className="mb-2">
                <button
                  type="button"
                  className={`px-6 py-2.5 rounded-md text-base font-semibold transition-colors duration-200 shadow-sm ${card.buttonStyle}`}
                >
                  {card.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}