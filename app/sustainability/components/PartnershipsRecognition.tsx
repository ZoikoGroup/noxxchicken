import React from 'react';

const partners = [
  { id: 1, name: <>Rainforest Alliance</> },
  { id: 2, name: <>Local NGO Partners</> },
  { id: 3, name: <>Sustainable<br />Agriculture Initiative</> },
];

export default function PartnershipsRecognition() {
  return (
    <section className="w-full bg-white py-[58px] px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Title */}
        <h2 className="text-[#333333] text-[32px] font-semibold text-center leading-[40px]">
          Partnerships &amp; Recognition
        </h2>

        {/* Subtitle - Reduced font thickness */}
        <p className="mt-[11px] text-[#666666] text-lg font-light text-center leading-7">
          Working with trusted organizations to amplify our impact.
        </p>

        {/* 3 Partner Cards */}
        <div className="mt-[42px] grid grid-cols-1 md:grid-cols-3 gap-5 w-full max-w-[712px]">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="w-full h-[80px] bg-[#F5F5F5] rounded-lg flex items-center justify-center text-center px-4"
            >
              <span className="text-[#666666] text-sm font-semibold leading-6">
                {partner.name}
              </span>
            </div>
          ))}
        </div>

        {/* Quote - Italicized */}
        <p className="mt-[42px] text-[#333333] text-lg font-normal italic text-center leading-7 max-w-[640px]">
          &quot;We are on the path toward global certifications such as B-Corp and MSC.&quot;
        </p>

        {/* Button - Thicker border */}
        <button
          type="button"
          className="mt-[25px] w-[192px] h-[48px] rounded-lg border-[2.5px] border-[#3FB057] text-[#3FB057] hover:bg-[#3FB057] hover:text-white transition-colors duration-200 text-base font-semibold flex items-center justify-center"
        >
          Meet Our Partners
        </button>
      </div>
    </section>
  );
}