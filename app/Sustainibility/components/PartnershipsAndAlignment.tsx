import React from 'react';

const partnershipsData = [
  {
    title: 'Caribbean Packaging Suppliers',
    description: (
      <>
        Working with local suppliers for sustainable packaging<br />solutions.
      </>
    ),
  },
  {
    title: 'Food Access NGOs',
    description: (
      <>
        Supporting organizations that improve community food<br />access.
      </>
    ),
  },
  {
    title: 'International Standards',
    description: (
      <>
        Exploring alignment with BRCGS and Rainforest<br />Alliance standards.
      </>
    ),
  },
];

export default function PartnershipsAndAlignment() {
  return (
    <section className="w-full bg-white py-12 px-4">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-[#E31E24] text-3xl font-semibold text-center font-sans leading-[51.20px] mb-8">
          Partnerships & Alignment
        </h2>

        {/* Equal Grid Layout - All 3 cards share exact same width and stretch equally */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-[1360px] mb-8 items-stretch">
          {partnershipsData.map((item, index) => (
            <div
              key={index}
              className="w-full bg-white rounded-lg border border-[#F8DEBE] p-6 flex flex-col justify-start min-h-[160px]"
            >
              <h3 className="text-[#333333] text-2xl font-semibold leading-9 mb-2">
                {item.title}
              </h3>
              <p className="text-[#333333] text-base font-normal leading-6">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <p className="text-[#333333] text-base font-normal italic leading-6 text-center">
          Presented as ongoing conversations, not achievements.
        </p>
      </div>
    </section>
  );
}