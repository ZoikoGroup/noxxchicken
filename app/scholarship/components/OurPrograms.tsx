import React from 'react';
import Image from 'next/image';

interface ProgramCardProps {
  phase: string;
  subtitle: string;
  points: string[];
}

const programsData: ProgramCardProps[] = [
  {
    phase: 'Phase 1',
    subtitle: 'Pilot, Years 1-2',
    points: [
      '5-10 scholarships per market (Caribbean, U.S., UK)',
      'Vocational partnerships with 1-2 culinary schools or training centers',
      'Small-scale mentorship pilot (Zoiko executives + franchise owners)',
    ],
  },
  {
    phase: 'Phase 2',
    subtitle: 'Expansion, Years 3+',
    points: [
      'Regional growth into Africa, Asia & Europe',
      'Scale mentorship and digital skills programs with Zoiko Tech',
      'Establish franchise-funded community bursaries',
    ],
  },
];

export default function OurPrograms() {
  return (
    <section className="w-full bg-[#FFFFFF] py-16 px-6 lg:px-10">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Section Title */}
        <h2 className="text-[#333333] text-3xl font-semibold                                                          leading-10 mb-12 text-center">
          Our Programs
        </h2>

        {/* Cards Grid */}
        <div className="w-full max-w-[1360px] grid grid-cols-1 md:grid-cols-2 gap-8">
          {programsData.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#F5F5F5] rounded-2xl border border-[#E5E5E5] overflow-hidden flex flex-col shadow-sm"
            >
              {/* Card Header with Linear Gradient */}
              <div className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] py-7 px-6 text-center flex flex-col items-center justify-center">
                <h3 className="text-white text-2xl font-bold                                                          leading-10">
                  {item.phase}
                </h3>
                <p className="text-white/90 text-base font-normal                                                          leading-6 mt-1">
                  {item.subtitle}
                </p>
              </div>

              {/* Card List Items */}
              <div className="p-6 lg:p-8 flex flex-col space-y-6 justify-center flex-1">
                {item.points.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start space-x-3.5">
                    <div className="shrink-0 mt-1 relative w-5 h-5">
                      <Image
                        src="/goal.png"
                        alt="Goal Icon"
                        width={20}
                        height={20}
                        className="object-contain"
                      />
                    </div>
                    <span className="text-[#666666] text-base font-normal                                                          leading-6">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}