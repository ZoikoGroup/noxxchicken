import React from 'react';

interface ScholarCard {
  name: string;
  location: string;
  quote: React.ReactNode;
  tag: string;
}

const scholars: ScholarCard[] = [
  {
    name: 'Aisha, Zoiko Scholar',
    location: 'Kingston, Jamaica',
    quote: (
      <>
        &quot;The Zoiko Foundation scholarship allowed me to<br />
        pursue my dream of studying culinary arts. Now I&apos;m<br />
        opening my own restaurant in my community.&quot;
      </>
    ),
    tag: 'Culinary Arts Graduate',
  },
  {
    name: 'Marcus, Zoiko Scholar',
    location: 'London, UK',
    quote: (
      <>
        &quot;With Zoiko&apos;s support, I completed my business<br />
        degree and now help other young entrepreneurs in<br />
        my community start their own ventures.&quot;
      </>
    ),
    tag: 'Business Graduate',
  },
  {
    name: 'Sofia, Zoiko Scholar',
    location: 'New York, USA',
    quote: (
      <>
        &quot;The mentorship program connected me with<br />
        industry leaders. I&apos;m now working in digital marketing<br />
        while completing my master&apos;s degree.&quot;
      </>
    ),
    tag: 'Digital Marketing Professional',
  },
];

export default function MeetOurScholars() {
  return (
    <section className="w-full bg-white py-16 px-6 lg:px-10 flex flex-col items-center">
      <div className="max-w-[1440px] w-full flex flex-col items-center">
        {/* Section Title */}
        <h2 className="text-[#333333] text-3xl font-semibold                                                    leading-10 mb-12 text-center">
          Meet Our Scholars
        </h2>

        {/* 3 Cards Grid */}
        <div className="w-full max-w-[1360px] grid grid-cols-1 md:grid-cols-3 gap-8">
          {scholars.map((scholar, index) => (
            <div
              key={index}
              className="w-full bg-[#F5F5F5] rounded-2xl border border-[#E5E5E5] overflow-hidden flex flex-col shadow-sm"
            >
              {/* Image / Placeholder Area */}
              <div className="w-full h-48 bg-[#5C5C5C]" />

              {/* Card Content with precise Figma spacing */}
              <div className="p-[25px] flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-[#E31E24] text-2xl font-bold                                                    leading-8 mb-1">
                    {scholar.name}
                  </h3>
                  <p className="text-[#999999] text-sm font-normal                                                    leading-6 mb-4">
                    {scholar.location}
                  </p>
                  <p className="text-[#666666] text-base font-light italic                                                    leading-6 mb-8">
                    {scholar.quote}
                  </p>
                </div>
                <div>
                  <span className="inline-block bg-[#28A745] text-white text-xs font-semibold                                                    px-3.5 py-1.5 rounded-full">
                    {scholar.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}