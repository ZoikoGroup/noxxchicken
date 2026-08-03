import React from 'react';
import Image from 'next/image';

const roadmapData = [
  {
    year: '2026',
    description: 'Expand compostable packaging to all operating stores (where suppliers allow).',
  },
  {
    year: '2027',
    description: 'Increase percentage of responsibly sourced chicken.',
  },
  {
    year: '2030',
    description: 'Improve energy efficiency in kitchens and restaurants.',
  },
];

export default function OurRoadmap() {
  return (
    <section className="w-full bg-white py-12 px-4">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-[#E31E24] text-3xl font-semibold text-center font-sans leading-[51.20px] mb-8">
          Our Roadmap
        </h2>

        {/* Content Card */}
        <div className="w-full max-w-[1360px] bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] p-8 lg:p-10 flex flex-col gap-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Image Container */}
            <div className="lg:col-span-5 w-full h-[288px] relative rounded-lg overflow-hidden bg-[#B3B3B3]">
              <Image
                src="/lect.png"
                alt="Our Roadmap"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Timeline Column */}
            <div className="lg:col-span-7 flex flex-col relative pl-6 lg:pl-10">
              {/* Vertical Line - stops cleanly before overflowing past the last dot */}
              <div className="absolute left-[7px] lg:left-[23px] top-[10px] bottom-[38px] w-0.5 bg-[#E31E24] z-0" />

              <div className="space-y-6 z-10">
                {roadmapData.map((item, index) => (
                  <div key={index} className="relative flex items-start pl-6">
                    {/* Timeline Dot */}
                    <div className="absolute -left-[21px] top-1.5 size-3 bg-[#FF8C00] rounded-sm z-10" />
                    
                    <div>
                      <span className="text-[#E31E24] text-lg font-semibold leading-7 block">
                        {item.year}
                      </span>
                      <p className="text-[#333333] text-base font-normal leading-6 mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Disclaimer Banner */}
          <div className="w-full bg-[#FFF3CD] border border-[#FFEAA7] rounded-lg p-4">
            <p className="text-[#856404] text-base font-normal italic leading-6">
              These are goals, not guarantees. Timelines depend on supplier readiness and regional regulations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}