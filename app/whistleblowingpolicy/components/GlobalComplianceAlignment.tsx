// components/GlobalComplianceAlignment.tsx
import React from 'react';

export default function GlobalComplianceAlignment() {
  return (
    <section className="w-full py-16 flex justify-center            ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px] mb-12 text-center">
          Global Compliance Alignment
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-8">
          
          {/* UK Card */}
          <div className="bg-[#F5F5F5] rounded-lg border-l-4 border-amber-500 pl-[60px] pr-6 py-5 flex flex-col justify-center shadow-sm h-24">
            <h3 className="text-red-600 text-lg font-bold leading-7 mb-1">
              UK
            </h3>
            <p className="text-stone-500 text-sm font-normal leading-6">
              Public Interest Disclosure Act (PIDA)
            </p>
          </div>

          {/* EU Card */}
          <div className="bg-[#F5F5F5] rounded-lg border-l-4 border-amber-500 pl-[60px] pr-6 py-5 flex flex-col justify-center shadow-sm h-24">
            <h3 className="text-red-600 text-lg font-bold leading-7 mb-1">
              EU
            </h3>
            <p className="text-stone-500 text-sm font-normal leading-6">
              Whistleblowing Directive
            </p>
          </div>

          {/* USA Card */}
          <div className="bg-[#F5F5F5] rounded-lg border-l-4 border-amber-500 pl-[60px] pr-6 py-5 flex flex-col justify-center shadow-sm h-24">
            <h3 className="text-red-600 text-lg font-bold leading-7 mb-1">
              USA
            </h3>
            <p className="text-stone-500 text-sm font-normal leading-6">
              Sarbanes-Oxley (SOX) protections
            </p>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="w-full bg-red-600 rounded-lg p-4 flex items-center justify-center text-center shadow-sm">
          <p className="text-white text-base font-medium leading-6">
            Applied consistently across Zoiko Foods operations in the Caribbean, Africa, and Asia.
          </p>
        </div>

      </div>
    </section>
  );
}