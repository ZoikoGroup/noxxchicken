// components/LegalGovernanceAlignment.tsx
import React from 'react';

export default function LegalGovernanceAlignment() {
  return (
    <section className="w-full py-12 flex justify-center                                                          ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        
        {/* Section Heading */}
        <h2 className="text-[#E31E24] text-3xl font-semibold leading-[51.20px] mb-8 text-center">
          Legal &amp; Governance Alignment
        </h2>

        {/* Main Wrapper Container */}
        <div className="w-full bg-[#FFF8F0] rounded-xl p-10 flex flex-col items-center shadow-sm relative">
          
          {/* Subtitle */}
          <p className="text-[#333333] text-base font-normal leading-6 text-center mb-6">
            This policy is part of Zoiko Foods Corp.&apos;s compliance framework under Zoiko Group Inc.
          </p>

          {/* Aligned With Heading */}
          <h3 className="text-[#E31E24] text-xl font-bold leading-8 text-center mb-8">
            Aligned with:
          </h3>

          {/* 4-Column Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full mb-8">
            
            {/* Card 1 */}
            <div className="bg-[#FFFFFF] rounded-lg border-l-4 border-[#FF8C00] p-6 flex items-center shadow-sm">
              <span className="text-[#333333] text-base font-medium leading-6">
                UK Criminal Finances Act<br />(2017)
              </span>
            </div>

            {/* Card 2 */}
            <div className="bg-[#FFFFFF] rounded-lg border-l-4 border-[#FF8C00] p-6 flex items-center shadow-sm">
              <span className="text-[#333333] text-base font-medium leading-6">
                U.S. IRS tax compliance<br />obligations
              </span>
            </div>

            {/* Card 3 */}
            <div className="bg-[#FFFFFF] rounded-lg border-l-4 border-[#FF8C00] p-6 flex items-center shadow-sm">
              <span className="text-[#333333] text-base font-medium leading-6">
                OECD tax transparency<br />standards
              </span>
            </div>

            {/* Card 4 */}
            <div className="bg-[#FFFFFF] rounded-lg border-l-4 border-[#FF8C00] p-6 flex items-center shadow-sm">
              <span className="text-[#333333] text-base font-medium leading-6">
                Relevant local tax laws in each<br />operating market
              </span>
            </div>

          </div>

          {/* Oversight Banner */}
          <div className="w-full bg-[#E31E24] rounded-lg py-4 px-6 text-center shadow-sm">
            <span className="text-white text-base font-normal leading-6">Oversight by Zoiko Foods </span>
            <span className="text-white text-base font-semibold leading-6">Finance &amp; Compliance Team</span>
            <span className="text-white text-base font-normal leading-6">.</span>
          </div>

        </div>

      </div>
    </section>
  );
}