// components/EnforcementSection.tsx
import React from "react";

export default function EnforcementSection() {
  return (
    <section className="w-full flex justify-center py-10 bg-white">
      <div className="w-[1360px] h-[486.36px] relative mx-auto">
        
        {/* Section Header */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[6px] text-center text-red-600 text-3xl font-semibold             leading-[51.20px] whitespace-nowrap">
          Enforcement &amp; Disciplinary Measures
        </div>

        {/* Content Box */}
        <div className="w-[1360px] h-96 left-0 top-[83.18px] absolute bg-[#FFF8F0] rounded-xl p-6 relative">
          
          {/* Subtitle / Header */}
          <div className="absolute left-[40px] top-[40px] text-zinc-800 text-base font-normal             leading-6">
            Breaches may lead to:
          </div>

          {/* Cards Container */}
          <div className="absolute top-[88px] left-[40px] right-[40px] flex flex-col gap-[18.39px]">
            
            {/* Card 1 */}
            <div className="w-[1280px] h-20 bg-white rounded-lg border-l-4 border-red-600 shadow-sm flex items-center px-[33px]">
              <div className="text-zinc-800 text-base font-light             leading-6">
                Termination of employment or franchise rights
              </div>
            </div>

            {/* Card 2 */}
            <div className="w-[1280px] h-20 bg-white rounded-lg border-l-4 border-red-600 shadow-sm flex items-center px-[33px]">
              <div className="text-zinc-800 text-base font-light             leading-6">
                Termination of supplier contracts
              </div>
            </div>

            {/* Card 3 */}
            <div className="w-[1280px] h-20 bg-white rounded-lg border-l-4 border-red-600 shadow-sm flex items-center px-[33px]">
              <div className="text-zinc-800 text-base font-light             leading-6">
                Referral to regulators and law enforcement where applicable
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}