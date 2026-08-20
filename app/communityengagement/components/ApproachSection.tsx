// components/ApproachSection.tsx
import React from "react";

const pillars = [
  {
    number: "1",
    title: "Food for All",
    description: "Tackling hunger and food insecurity in our communities",
  },
  {
    number: "2",
    title: "Youth & Education",
    description: "Building opportunities for young people to thrive",
  },
  {
    number: "3",
    title: "Cultural Pride & Local Impact",
    description: "Celebrating heritage and empowering neighborhoods",
  },
];

export default function ApproachSection() {
  return (
    <section className="w-full bg-[#FFF8F0]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-12 flex flex-col items-center">
        <h2 className="text-[32px] font-semibold leading-[41.6px] text-[#333333]">
          Our Approach
        </h2>
        <p className="mt-3 max-w-[988px] text-center text-lg leading-[28.8px] text-[#666666]">
          Grounded in Zoiko Group&apos;s social responsibility framework, our
          community engagement follows a simple principle: start locally, scale
          globally, and measure impact transparently.
        </p>
        <h3 className="mt-12 text-[23px] font-bold leading-[32.2px] text-[#E31E24]">
          Three Pillars
        </h3>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="flex flex-col items-start rounded-2xl border border-[#FFF8F0] bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
            >
              <div className="w-10 h-10 rounded-full bg-[#E31E24] flex items-center justify-center text-white text-xl font-bold leading-[32px]">
                {pillar.number}
              </div>
              <h4 className="mt-5 text-[18px] font-semibold leading-[25.2px] text-[#E31E24]">
                {pillar.title}
              </h4>
              <p className="mt-2 text-sm leading-[22.4px] text-[#666666]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
