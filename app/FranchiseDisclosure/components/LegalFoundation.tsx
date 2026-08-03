import React from 'react';

export default function LegalFoundation() {
  const complianceItems = [
    'FTC Franchise Rule (USA)',
    'UK & EU Franchise Association guidelines',
    'Local franchise disclosure laws in other regions',
  ];

  return (
    <section className="w-full max-w-[1360px] mx-auto py-8 px-4">
      {/* Section Title */}
      <h2 className="text-[#E31E24] text-2xl sm:text-3xl font-semibold font-sans text-center leading-[51.20px] mb-6">
        Legal Foundation
      </h2>

      {/* Main Container with #FFF8F0 Background */}
      <div className="w-full bg-[#FFF8F0] rounded-xl p-6 sm:p-[40px] flex flex-col gap-6">
        {/* Intro Subtitle */}
        <p className="text-[#333333] text-base font-normal font-sans leading-6">
          Noxx Chicken complies with:
        </p>

        {/* 3-Card Compliance Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {complianceItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border-l-4 border-[#FF8C00] h-24 p-4 flex items-center justify-center text-center shadow-sm"
            >
              <span className="text-[#333333] text-base font-normal font-sans leading-6">
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* Highlighted Banner Callout */}
        <div className="w-full bg-[#E31E24] rounded-lg p-4 sm:p-6 flex items-center justify-center text-center mt-2">
          <p className="text-white text-base italic font-normal font-sans leading-6 max-w-[1045px]">
            "Franchise Disclosure Documents (FDDs) or equivalent are shared only with qualified applicants under NDA, in accordance with local law."
          </p>
        </div>
      </div>
    </section>
  );
}