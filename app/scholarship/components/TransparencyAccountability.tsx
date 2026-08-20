import React from 'react';
import Image from 'next/image';

export default function TransparencyAccountability() {
  return (
    <section className="w-full bg-[#FFF8F0] py-16 px-6 lg:px-10 flex flex-col items-center">
      <div className="max-w-[1440px] w-full flex flex-col items-center">
        {/* Section Title */}
        <h2 className="text-[#333333] text-3xl font-semibold                                                                leading-10 mb-4 text-center">
          Transparency &amp; Accountability
        </h2>

        <h3 className="text-[#E31E24] text-2xl font-bold                                                                leading-8 mb-12 text-center">
          Metrics We Track
        </h3>

        {/* Metrics Cards Grid */}
        <div className="w-full max-w-[1360px] grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Metric 1: Scholarships Awarded */}
          <div className="bg-[#FFFFFF] rounded-xl p-6 shadow-[0px_2px_8px_0px_rgba(0,0,0,0.05)] flex items-center space-x-5">
            <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
              <Image
                src="/00.png"
                alt="Scholarships Awarded Icon"
                width={48}
                height={48}
                className="object-contain"
              />
            </div>
            <span className="text-[#333333] text-base font-semibold                                                                leading-6">
              Scholarships Awarded
            </span>
          </div>

          {/* Metric 2: Training Hours Delivered */}
          <div className="bg-[#FFFFFF] rounded-xl p-6 shadow-[0px_2px_8px_0px_rgba(0,0,0,0.05)] flex items-center space-x-5">
            <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
              <Image
                src="/clock.png"
                alt="Training Hours Delivered Icon"
                width={48}
                height={48}
                className="object-contain"
              />
            </div>
            <span className="text-[#333333] text-base font-semibold                                                                leading-6">
              Training Hours Delivered
            </span>
          </div>

          {/* Metric 3: Student Success Stories */}
          <div className="bg-[#FFFFFF] rounded-xl p-6 shadow-[0px_2px_8px_0px_rgba(0,0,0,0.05)] flex items-center space-x-5">
            <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
              <Image
                src="/increase.png"
                alt="Student Success Stories Icon"
                width={48}
                height={48}
                className="object-contain"
              />
            </div>
            <span className="text-[#333333] text-base font-semibold                                                                leading-6">
              Student Success Stories
            </span>
          </div>
        </div>

        {/* Impact Report Banner */}
        <div className="w-full max-w-[1360px] bg-[#FFFFFF] rounded-2xl p-8 sm:p-10 shadow-[0px_4px_16px_0px_rgba(0,0,0,0.10)] flex flex-col items-center text-center">
          <div className="w-full bg-gradient-to-r from-[#E31E24] to-[#f59e0b] rounded-xl p-6 mb-6 flex items-center justify-center shadow-sm">
            <p className="text-white text-lg sm:text-xl font-semibold                                                                leading-7">
              &quot;100% of guest and donor contributions go directly to scholarships.&quot;
            </p>
          </div>
          <p className="text-[#666666] text-base font-normal                                                                leading-6">
            Annual &quot;Impact Report&quot; — audited and shared publicly for complete transparency.
          </p>
        </div>
      </div>
    </section>
  );
}