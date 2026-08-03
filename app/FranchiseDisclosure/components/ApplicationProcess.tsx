import React from 'react';

const processSteps = [
  {
    stepNumber: 1,
    title: 'Expression of Interest',
    description: 'Submit inquiry.',
  },
  {
    stepNumber: 2,
    title: 'Preliminary Review',
    description: 'Market fit and capacity assessed.',
  },
  {
    stepNumber: 3,
    title: 'Qualification & NDA',
    description: 'FDD shared (if legally required).',
  },
  {
    stepNumber: 4,
    title: 'Due Diligence',
    description: 'Discussions, legal and financial review.',
  },
  {
    stepNumber: 5,
    title: 'Agreement & Onboarding',
    description: 'Training and integration into Noxx ecosystem.',
  },
];

export default function ApplicationProcess() {
  return (
    <section className="w-full max-w-[1360px] mx-auto py-8 px-4">
      {/* Section Heading */}
      <h2 className="text-[#E31E24] text-2xl sm:text-3xl font-semibold font-sans text-center leading-[51.20px] mb-8">
        Franchise Application Process
      </h2>

      {/* Steps Container */}
      <div className="max-w-[800px] mx-auto flex flex-col gap-8">
        {processSteps.map((step, index) => {
          const isLast = index === processSteps.length - 1;

          return (
            <div key={step.stepNumber} className="relative">
              {/* Card Container */}
              <div className="bg-[#F5F5F5] rounded-xl p-6 min-h-[128px] flex items-start gap-6 shadow-sm">
                {/* Step Circle Badge */}
                <div className="w-12 h-12 shrink-0 bg-[#E31E24] rounded-full flex items-center justify-center text-white text-lg font-bold font-sans">
                  {step.stepNumber}
                </div>

                {/* Content Area */}
                <div className="flex flex-col justify-center">
                  <h3 className="text-[#E31E24] text-xl sm:text-2xl font-bold font-sans leading-9">
                    {step.title}
                  </h3>
                  <p className="text-[#333333] text-base font-normal font-sans leading-6 mt-1">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connecting Line between cards */}
              {!isLast && (
                <div className="absolute left-[47px] -bottom-8 w-[2px] h-8 bg-[#FF8C00] z-10" />
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Disclaimer (Italic) */}
      <p className="text-center text-[#666666] text-base italic font-normal font-sans leading-6 mt-8">
        Disclaimer: "Timelines vary by jurisdiction and individual case."
      </p>
    </section>
  );
}