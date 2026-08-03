// components/ApplicationProcessSection.tsx
import React from "react";

interface Step {
  number: number;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    number: 1,
    title: "Apply Online",
    description: "Submit your application through our careers portal.",
  },
  {
    number: 2,
    title: "Meet the Team",
    description: "Interview with our hiring team and potential colleagues.",
  },
  {
    number: 3,
    title: "Start Growing Flavor With Us",
    description: "Begin your journey with comprehensive onboarding.",
  },
];

export default function ApplicationProcessSection() {
  return (
    <section className="w-full bg-white py-[55px] px-4 md:px-8">
      <div className="max-w-[1360px] mx-auto flex flex-col items-center text-center">
        {/* Section Heading */}
        <h2 className="text-[#E31E24] text-3xl font-semibold        leading-[51.20px] mb-12">
          Application Process
        </h2>

        {/* 3 Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full mb-14">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="flex flex-col items-center text-center"
            >
              {/* Number Badge */}
              <div className="w-14 h-14 bg-gradient-to-br from-[#E31E24] to-amber-500 rounded-full flex items-center justify-center text-white text-2xl font-bold        leading-10 mb-6 shadow-sm shrink-0">
                {step.number}
              </div>

              {/* Step Title */}
              <h3 className="text-[#333333] text-xl lg:text-2xl font-semibold        leading-9 mb-2 whitespace-nowrap">
                {step.title}
              </h3>

              {/* Step Description - Forced to strictly 1 line */}
              <p className="text-[#333333] text-sm lg:text-base font-normal        leading-6 whitespace-nowrap">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Tagline */}
        <p className="text-[#E31E24] text-lg font-semibold        leading-7">
          Simple. Fast. Startup-Ready.
        </p>
      </div>
    </section>
  );
}