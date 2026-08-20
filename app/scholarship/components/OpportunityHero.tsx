import React from 'react';

export default function OpportunityHero() {
  return (
    <div className="w-full bg-gradient-to-r from-[#E31E24E5] to-[#FF8C00CC] py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center overflow-hidden">
      <div className="max-w-[1440px] w-full flex flex-col items-center">
        {/* Title */}
        <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold                                                      leading-tight lg:leading-[57.60px] mb-4">
          Opening Doors to Opportunity
        </h1>

        {/* Subtitle */}
        <p className="text-white text-base sm:text-lg lg:text-xl font-normal                                                      leading-6 max-w-[720px] mb-8">
          Through the Zoiko Foundation, we invest in education,<br className="hidden sm:inline" /> skills, and mentorship to empower the next generation.
        </p>

        {/* Apply Now Button */}
        <button className="w-32 h-11 bg-white rounded-lg flex items-center justify-center shadow-md transition-transform active:scale-95 hover:bg-gray-50">
          <span className="text-[#E31E24] text-base font-semibold                                                     ">
            Apply Now
          </span>
        </button>
      </div>
    </div>
  );
}