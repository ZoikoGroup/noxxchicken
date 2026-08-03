import React from 'react';

export default function EthicsAndCompliance() {
  return (
    <section className="w-full max-w-[1360px] mx-auto py-8 px-4">
      {/* Section Heading */}
      <h2 className="text-[#E31E24] text-2xl sm:text-3xl font-semibold font-sans text-center leading-[51.20px] mb-8">
        Ethics & Compliance
      </h2>

      {/* 4 Cards Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Governance Framework */}
        <div className="bg-[#FFF8F0] rounded-xl h-[288px] p-6 flex flex-col items-center justify-center text-center">
          <h3 className="text-[#333333] text-2xl font-bold font-sans leading-9 mb-4">
            Governance
            <br />
            Framework
          </h3>
          <p className="text-[#333333] text-base font-normal font-sans leading-6">
            Aligned with{' '}
            <span className="font-bold">
              Zoiko Group's Governance & Ethics framework
            </span>
            .
          </p>
        </div>

        {/* Card 2: Transparent Franchising */}
        <div className="bg-[#FFF8F0] rounded-xl h-[288px] p-6 flex flex-col items-center justify-center text-center">
          <h3 className="text-[#333333] text-2xl font-bold font-sans leading-9 mb-4">
            Transparent
            <br />
            Franchising
          </h3>
          <p className="text-[#333333] text-base font-normal font-sans leading-6">
            No hidden fees, clear contracts.
          </p>
        </div>

        {/* Card 3: Zero Tolerance */}
        <div className="bg-[#FFF8F0] rounded-xl h-[288px] p-6 flex flex-col items-center justify-center text-center">
          <h3 className="text-[#333333] text-2xl font-bold font-sans leading-9 mb-4">
            Zero Tolerance
          </h3>
          <p className="text-[#333333] text-base font-normal font-sans leading-6">
            For bribery, corruption, or
            <br />
            exploitative practices.
          </p>
        </div>

        {/* Card 4: Legal Compliance */}
        <div className="bg-[#FFF8F0] rounded-xl h-[288px] p-6 flex flex-col items-center justify-center text-center">
          <h3 className="text-[#333333] text-2xl font-bold font-sans leading-9 mb-4">
            Legal Compliance
          </h3>
          <p className="text-[#333333] text-base font-normal font-sans leading-6">
            Franchisees must comply with{' '}
            <span className="font-bold">local labor and food safety laws</span>.
          </p>
        </div>
      </div>
    </section>
  );
}