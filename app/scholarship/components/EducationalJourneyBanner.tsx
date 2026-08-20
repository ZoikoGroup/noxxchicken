import React from 'react';

export default function EducationalJourneyBanner() {
  return (
    <div className="w-full bg-[#E31E24] shadow-[0px_-4px_12px_0px_rgba(0,0,0,0.10)] py-4 px-6 lg:px-10 flex items-center justify-center">
      <div className="max-w-[1440px] w-full flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Banner Text */}
        <span className="text-white text-base font-semibold                                               leading-6 text-center sm:text-left">
          Ready to start your educational journey?
        </span>

        {/* Action Button */}
        <button className="bg-white rounded-lg px-6 py-2.5 flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors shrink-0">
          <span className="text-[#E31E24] text-base font-semibold                                              ">
            Apply for Scholarship
          </span>
        </button>
      </div>
    </div>
  );
}