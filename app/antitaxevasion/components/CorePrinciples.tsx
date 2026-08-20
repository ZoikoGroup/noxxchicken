// components/CorePrinciples.tsx
import React from 'react';

export default function CorePrinciples() {
  return (
    <section className="w-full py-12 flex justify-center                                                      ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        
        {/* Main Wrapper Container */}
        <div className="w-full bg-[#FFF8F0] rounded-xl p-10 flex flex-col items-center shadow-sm">
          
          {/* Section Heading */}
          <h2 className="text-[#E31E24] text-3xl font-semibold leading-[51.20px] mb-8 text-center">
            Core Principles
          </h2>

          {/* 4-Column Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
            
            {/* Card 1: Zero Tolerance */}
            <div className="w-full h-56 bg-[#FFFFFF] rounded-xl outline outline-2 outline-offset-[-2px] outline-[#F5F5F5] relative flex flex-col items-center text-center shadow-sm">
              <h3 className="absolute top-[48px] text-[#333333] text-2xl font-bold leading-9">
                Zero Tolerance
              </h3>
              <p className="absolute top-[102px] text-[#333333] text-base font-normal leading-6 px-4">
                No direct tax evasion or facilitation<br />
                by employees, franchisees, or<br />
                partners.
              </p>
            </div>

            {/* Card 2: Accurate Reporting */}
            <div className="w-full h-56 bg-[#FFFFFF] rounded-xl outline outline-2 outline-offset-[-2px] outline-[#F5F5F5] relative flex flex-col items-center text-center shadow-sm">
              <h3 className="absolute top-[48px] text-[#333333] text-2xl font-bold leading-9">
                Accurate Reporting
              </h3>
              <p className="absolute top-[102px] text-[#333333] text-base font-normal leading-6 px-4">
                All records must reflect<br />
                transactions honestly.
              </p>
            </div>

            {/* Card 3: Local Compliance */}
            <div className="w-full h-56 bg-[#FFFFFF] rounded-xl outline outline-2 outline-offset-[-2px] outline-[#F5F5F5] relative flex flex-col items-center text-center shadow-sm">
              <h3 className="absolute top-[48px] text-[#333333] text-2xl font-bold leading-9">
                Local Compliance
              </h3>
              <p className="absolute top-[102px] text-[#333333] text-base font-normal leading-6 px-4">
                Taxes paid where obligations arise.
              </p>
            </div>

            {/* Card 4: Shared Responsibility */}
            <div className="w-full h-56 bg-[#FFFFFF] rounded-xl outline outline-2 outline-offset-[-2px] outline-[#F5F5F5] relative flex flex-col items-center text-center shadow-sm">
              <h3 className="absolute top-[48px] text-[#333333] text-2xl font-bold leading-9">
                Shared Responsibility
              </h3>
              <p className="absolute top-[102px] text-[#333333] text-base font-normal leading-6 px-4">
                Franchisees, suppliers, and<br />
                contractors are equally bound by<br />
                this policy.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}