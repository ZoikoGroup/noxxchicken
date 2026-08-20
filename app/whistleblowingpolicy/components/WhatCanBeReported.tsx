import React from 'react';

export default function WhatCanBeReported() {
  return (
    <section className="w-full bg-[#FFFAE8] py-16 flex justify-center                            ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px] mb-12 text-center">
          What Can Be Reported?
        </h2>

        {/* Cards Grid - 3 columns, 2 rows matching the layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-[1200px] items-stretch">
          
          {/* Card 1 */}
          <div className="bg-[#F5F5F5] rounded-lg border-l-4 border-amber-500 p-6 flex items-center gap-4 shadow-sm min-h-[104px]">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shrink-0">
              <span className="text-white text-lg font-bold leading-7">1</span>
            </div>
            <p className="text-zinc-800 text-base font-bold leading-6">
              Fraud, bribery, or<br />corruption
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#F5F5F5] rounded-lg border-l-4 border-amber-500 p-6 flex items-center gap-4 shadow-sm min-h-[104px]">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shrink-0">
              <span className="text-white text-lg font-bold leading-7">2</span>
            </div>
            <p className="text-zinc-800 text-base font-bold leading-6">
              Tax evasion or facilitation
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#F5F5F5] rounded-lg border-l-4 border-amber-500 p-6 flex items-center gap-4 shadow-sm min-h-[104px]">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shrink-0">
              <span className="text-white text-lg font-bold leading-7">3</span>
            </div>
            <p className="text-zinc-800 text-base font-bold leading-6">
              Food safety or quality<br />violations
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-[#F5F5F5] rounded-lg border-l-4 border-amber-500 p-6 flex items-center gap-4 shadow-sm min-h-[104px]">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shrink-0">
              <span className="text-white text-lg font-bold leading-7">4</span>
            </div>
            <p className="text-zinc-800 text-base font-bold leading-6">
              Human rights or labor<br />abuses
            </p>
          </div>

          {/* Card 5 */}
          <div className="bg-[#F5F5F5] rounded-lg border-l-4 border-amber-500 p-6 flex items-center gap-4 shadow-sm min-h-[104px]">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shrink-0">
              <span className="text-white text-lg font-bold leading-7">5</span>
            </div>
            <p className="text-zinc-800 text-base font-bold leading-6">
              Environmental and<br />sustainability breaches
            </p>
          </div>

          {/* Card 6 */}
          <div className="bg-[#F5F5F5] rounded-lg border-l-4 border-amber-500 p-6 flex items-center gap-4 shadow-sm min-h-[104px]">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shrink-0">
              <span className="text-white text-lg font-bold leading-7">6</span>
            </div>
            <p className="text-zinc-800 text-base font-bold leading-6">
              Violations of the Code of<br />Ethics or other Zoiko<br />Foods policies
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}