import React from 'react';
import Image from 'next/image';

interface Pathway {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: React.ReactNode;
  tags?: string[];
  progression?: string[];
  quote?: React.ReactNode;
  description: React.ReactNode;
  buttonText: string;
}

const pathwaysData: Pathway[] = [
  {
    id: 'restaurant',
    imageSrc: '/24.png',
    imageAlt: 'Restaurant Icon',
    title: (
      <>
        Restaurant to<br />Leadership
      </>
    ),
    progression: ['Crew', 'Shift Leader', 'Store Manager', 'Regional Manager'],
    description: (
      <>
        Shows progression, not just entry-<br />level work.
      </>
    ),
    buttonText: 'Explore Restaurant Careers',
  },
  {
    id: 'corporate',
    imageSrc: '/0.png',
    imageAlt: 'Global Ops Icon',
    title: (
      <>
        Corporate HQ &amp;<br />Global Ops
      </>
    ),
    tags: ['Finance', 'Marketing', 'Tech', 'Supply Chain', 'HR'],
    description: (
      <>
        Global mobility opportunities<br />across the USA, UK, and<br />Caribbean.
      </>
    ),
    buttonText: 'View Corporate Roles',
  },
  {
    id: 'franchise',
    imageSrc: '/hand.png',
    imageAlt: 'Franchise Icon',
    title: (
      <>
        Franchise &amp;<br />Development
      </>
    ),
    tags: ['Support', 'Training', 'Partnerships'],
    description: (
      <>
        Appeals to entrepreneurs &amp;<br />business development<br />professionals.
      </>
    ),
    buttonText: 'Learn About Franchise',
  },
  {
    id: 'internships',
    imageSrc: '/00.png',
    imageAlt: 'Graduate Program Icon',
    title: (
      <>
        Internships &amp;<br />Graduate Programs
      </>
    ),
    quote: (
      <>
        &quot;Learn fast, make an impact,<br />grow global.&quot;
      </>
    ),
    description: (
      <>
        Early-career entry point for future<br />leaders.
      </>
    ),
    buttonText: 'Apply for Programs',
  },
];

export const CareerPathways: React.FC = () => {
  return (
    <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <h2 className="text-center text-[#333333] text-2xl sm:text-3xl font-semibold        leading-10 mb-10">
          Career Pathways — Clear &amp; Transparent
        </h2>

        {/* Pathways Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center items-stretch">
          {pathwaysData.map((pathway) => (
            <div
              key={pathway.id}
              className="w-full max-w-[320px] bg-[#FFF8F0] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#FFF8F0] p-6 flex flex-col justify-between shadow-sm transition-shadow hover:shadow-md"
            >
              {/* Card Top / Header Content */}
              <div className="flex flex-col items-center w-full">
                {/* Reduced Image / Icon Container (48px) */}
                <div className="w-12 h-12 relative mb-4 flex items-center justify-center">
                  <Image
                    src={pathway.imageSrc}
                    alt={pathway.imageAlt}
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>

                {/* Card Title */}
                <h3 className="text-[#E31E24] text-xl sm:text-2xl font-bold        leading-8 text-center flex items-center justify-center min-h-[64px]">
                  {pathway.title}
                </h3>

                {/* Middle Content Section (Progression / Tags / Quote) */}
                <div className="min-h-[68px] w-full flex items-center justify-center my-3">
                  {/* Step-by-Step Career Progression */}
                  {pathway.progression && (
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      {pathway.progression.map((step, idx) => (
                        <React.Fragment key={step}>
                          <span className="bg-[#E31E24] text-white text-xs font-semibold px-2.5 py-1 rounded-2xl        leading-5">
                            {step}
                          </span>
                          {idx < pathway.progression!.length - 1 && (
                            <span className="text-[#E31E24] font-bold text-xs select-none">
                              →
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  )}

                  {/* Department Tags */}
                  {pathway.tags && (
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      {pathway.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-[#FF8C00] text-white text-xs font-semibold px-2.5 py-1 rounded-xl        leading-4"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Quote Block with Italic Styling */}
                  {pathway.quote && (
                    <p className="text-[#E31E24] text-base font-semibold italic        leading-6 text-center">
                      {pathway.quote}
                    </p>
                  )}
                </div>

                {/* Card Description */}
                <div className="min-h-[56px] w-full flex items-center justify-center">
                  <p className="text-[#666666] text-base font-normal        leading-6 text-center">
                    {pathway.description}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                className="w-full mt-6 py-3 px-4 border-2 border-[#E31E24] rounded-lg text-[#E31E24] font-semibold text-base        hover:bg-[#E31E24] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#E31E24] focus:ring-offset-2"
              >
                {pathway.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerPathways;