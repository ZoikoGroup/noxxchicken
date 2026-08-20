import React from 'react';

export default function PartnershipPhilosophySection() {
  const priorities = [
    {
      title: 'Food Security',
      description: 'Hunger relief and food bank support programs',
    },
    {
      title: 'Youth & Education',
      description: 'Nutrition, entrepreneurship, and mentorship initiatives',
    },
    {
      title: 'Cultural Empowerment',
      description: 'Celebrating heritage through events and nonprofits',
    },
    {
      title: 'Sustainability',
      description: 'Waste reduction, eco-packaging, and environmental charities',
    },
  ];

  return (
    <section className="w-full bg-[#FFF8F0] py-16 px-4 md:px-8 font-['Inter',sans-serif]">
      <div className="max-w-[1000px] mx-auto flex flex-col items-center">
        {/* Main Heading */}
        <h2 className="text-[#E31E24] text-3xl font-semibold leading-10 text-center mb-8">
          Our Partnership Philosophy
        </h2>

        {/* Framework Statement */}
        <p className="text-[#666666] text-lg font-normal leading-7 text-center max-w-[926px] mb-8">
          Partnerships align with{' '}
          <span className="font-bold">Zoiko Group&apos;s global social impact framework</span>
          , focusing on sustainable relationships designed to grow into long-term collaborations as we scale.
        </p>

        {/* Border Line below text */}
        <div className="w-full border-t border-stone-300 mb-12" />

        {/* Four Priority Areas Heading */}
        <h3 className="text-[#E31E24] text-2xl font-bold leading-8 text-center mb-10">
          Four Priority Areas
        </h3>

        {/* Priority Grid - Left Aligned */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full text-left">
          {priorities.map((item, index) => (
            <div key={index} className="flex flex-col items-start space-y-3">
              <h4 className="text-[#E31E24] text-lg font-semibold leading-6">
                {item.title}
              </h4>
              <p className="text-[#666666] text-sm font-normal leading-6">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}