// components/LegalGovernanceSection.tsx
import React from "react";

export default function LegalGovernanceSection() {
  return (
    <section className="w-full flex justify-center py-10 bg-white">
      <div className="w-[1360px] h-80 relative mx-auto">
        
        {/* Section Header */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[21px] text-center text-red-600 text-3xl font-semibold                 leading-[51.20px] whitespace-nowrap">
          Legal &amp; Governance Alignment
        </div>

        {/* Content Box */}
        <div className="w-[1360px] h-64 left-0 top-[83.19px] absolute bg-[#FFF8F0] rounded-xl p-6 relative">
          
          {/* Subtitle / Policy Text */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[42px] text-center whitespace-nowrap">
            <span className="text-zinc-800 text-base font-normal                 leading-6">
              Policy is part of{" "}
            </span>
            <span className="text-red-600 text-base font-semibold                 leading-6">
              Zoiko Foods Corp.&apos;s governance system
            </span>
            <span className="text-zinc-800 text-base font-normal                 leading-6">
              {" "}under Zoiko Group Inc.
            </span>
          </div>

          {/* Cards Container */}
          <div className="absolute top-[96px] left-[40px] right-[40px] flex gap-6 justify-between">
            
            {/* Card 1: UK Bribery Act */}
            <div className="w-72 h-32 bg-white rounded-lg border-l-4 border-amber-500 shadow-sm relative p-6 flex flex-col justify-center">
              <div className="text-zinc-800 text-lg font-bold                 leading-7">
                UK Bribery Act (2010)
              </div>
            </div>

            {/* Card 2: FCPA */}
            <div className="w-72 h-32 bg-white rounded-lg border-l-4 border-amber-500 shadow-sm relative p-6 flex flex-col justify-center">
              <div className="text-zinc-800 text-lg font-bold                 leading-7">
                U.S. Foreign Corrupt<br />Practices Act (FCPA)
              </div>
            </div>

            {/* Card 3: OECD */}
            <div className="w-72 h-32 bg-white rounded-lg border-l-4 border-amber-500 shadow-sm relative p-6 flex flex-col justify-center">
              <div className="text-zinc-800 text-lg font-bold                 leading-7">
                OECD Anti-Bribery<br />Convention
              </div>
            </div>

            {/* Card 4: Local Laws */}
            <div className="w-72 h-32 bg-white rounded-lg border-l-4 border-amber-500 shadow-sm relative p-6 flex flex-col justify-center">
              <div className="text-zinc-800 text-lg font-bold                 leading-7">
                Local anti-corruption<br />laws
              </div>
              <div className="text-stone-500 text-xs font-normal                 leading-5 mt-1">
                Caribbean, EU, Africa, and Asia
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}