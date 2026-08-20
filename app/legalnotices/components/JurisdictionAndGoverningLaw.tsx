// components/JurisdictionAndGoverningLaw.tsx
import React from 'react';

export default function JurisdictionAndGoverningLaw() {
  return (
    <section className="w-full py-12 flex justify-center                                         ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        
        {/* Section Heading */}
        <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px] mb-8 text-center">
          Jurisdiction &amp; Governing Law
        </h2>

        {/* Main Wrapper Container */}
        <div className="w-full bg-[#FFFAE8] rounded-xl p-10 flex flex-col gap-6 shadow-sm">
          
          {/* Card 1: Primary Jurisdiction */}
          <div className="w-full bg-white rounded-lg border-l-4 border-amber-500 py-7 pl-[53px] pr-8 flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-sm gap-4">
            <div>
              <h3 className="text-red-600 text-lg font-bold leading-7 mb-1">
                Primary Jurisdiction
              </h3>
              <p className="text-zinc-800 text-base leading-6">
                <span className="font-bold">California, USA</span> <span className="font-normal">(Zoiko Foods Corp. HQ)</span>
              </p>
            </div>
          </div>

          {/* Card 2: Consumer Protections Retained */}
          <div className="w-full bg-red-600 rounded-lg p-6 flex flex-col gap-3 shadow-sm text-white">
            <h3 className="text-2xl font-bold leading-9">
              Consumer Protections Retained
            </h3>
            <p className="text-base font-normal leading-6">
              Guests in other regions retain{' '}
              <span className="bg-white text-red-600 px-1.5 py-0.5 rounded font-normal">
                mandatory consumer protections under local law
              </span>{' '}
              (UK/EU consumer directives, Caribbean and African consumer rights laws, etc.).
            </p>
          </div>

          {/* Card 3: Dispute Resolution */}
          <div className="w-full bg-white rounded-lg p-6 flex items-center shadow-sm">
            <p className="text-zinc-800 text-base leading-6">
              <span className="font-bold">Dispute Resolution:</span>{' '}
              <span className="font-medium">Disputes resolved according to applicable jurisdiction.</span>
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}