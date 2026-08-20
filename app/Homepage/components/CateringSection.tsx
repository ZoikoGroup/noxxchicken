import React from 'react';
import Image from 'next/image';

const tabs = ['Corporate Orders', 'Events & Socials', 'Weddings & Celebrations'];

export default function CateringSection() {
  return (
    <section className="relative w-full bg-orange-50 py-[60px]">
      <div className="max-w-[1440px] mx-auto px-[220px]">
        {/* Title */}
        <h2 className="text-center text-[#E31E24] text-3xl font-bold font-['Times_New_Roman']">
          Catering for Every Occasion
        </h2>
        <p className="text-center text-stone-500 text-xl font-normal font-['Times_New_Roman'] mt-[6px]">
          Bring global flavors to your next event
        </p>

        {/* Tabs */}
        <div className="mt-[22px] w-[566px] h-14 mx-auto bg-white rounded-full outline outline-2 outline-offset-[-2px] outline-gray-200 flex items-center p-[5px]">
          {tabs.map((tab, i) => (
            <div
              key={tab}
              className={`h-11 px-5 rounded-full flex items-center justify-center cursor-pointer ${
                i === 0 ? 'bg-gradient-to-r from-[#E31E24] to-amber-500' : ''
              }`}
            >
              <span className={`text-sm font-bold font-['Times_New_Roman'] ${i === 0 ? 'text-white' : 'text-stone-500'}`}>
                {tab}
              </span>
            </div>
          ))}
        </div>

        {/* Image */}
        <div className="mt-[40px] w-[1000px] h-[462px] mx-auto relative rounded-xl overflow-hidden border border-[#E31E24]">
          <Image
            src="/z3.png"
            alt="Catering"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
