'use client';

import React, { useState } from 'react';

const accordionData = [
  {
    title: 'Business Overview',
    content:
      'General overview of the brand history, corporate structure, operational philosophy, and market presence.',
  },
  {
    title: 'Franchise Model',
    content:
      'Information on store formats, layout requirements, and regional licensing scope.',
  },
  {
    title: 'Franchisee Obligations',
    content:
      'General responsibilities regarding site management, quality assurance, brand standards compliance, and local operations.',
  },
  {
    title: 'Support Provided',
    content:
      'Overview of site selection assistance, initial training programs, supply chain logistics, and operational guidance.',
  },
];

export default function PubliclyDisclosedInfo() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full max-w-[1360px] mx-auto py-8 px-4">
      {/* Section Heading */}
      <h2 className="text-[#E31E24] text-2xl sm:text-3xl font-semibold font-sans text-center leading-[51.20px] mb-6">
        Publicly Disclosed Information
      </h2>

      {/* Sub-container with #FFF8F0 Background */}
      <div className="w-full bg-[#FFF8F0] rounded-xl overflow-hidden shadow-sm">
        {accordionData.map((item, index) => {
          const isOpen = openIndex === index;
          const isLast = index === accordionData.length - 1;

          return (
            <div
              key={index}
              className={`w-full ${!isLast ? 'border-b border-[#E5E5E5]' : ''}`}
            >
              {/* Accordion Header Bar */}
              <button
                type="button"
                onClick={() => toggleAccordion(index)}
                className="w-full min-h-[96px] px-6 sm:px-8 py-6 flex items-center justify-between text-left transition-colors duration-150 hover:bg-[#FFF3E6] focus:outline-none"
              >
                <span className="text-[#333333] text-xl sm:text-2xl font-bold font-sans leading-9">
                  {item.title}
                </span>
                <span className="text-[#E31E24] text-2xl sm:text-3xl font-bold font-sans leading-10 select-none ml-4">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              {/* Collapsible Content Area */}
              {isOpen && (
                <div className="px-6 sm:px-8 pb-6 text-[#666666] text-base font-normal font-sans leading-relaxed">
                  {item.content}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Disclaimer Note */}
      <p className="text-center text-[#666666] text-base font-normal font-sans leading-6 mt-6">
        Note: No dollar amounts or contractual terms listed.
      </p>
    </section>
  );
}