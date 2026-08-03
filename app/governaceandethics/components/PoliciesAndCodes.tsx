import React from 'react';
import Image from 'next/image';

interface PolicyCardProps {
  iconSrc: string;
  alt: string;
  title: React.ReactNode;
  description: React.ReactNode;
  pdfUrl?: string;
}

const policies: PolicyCardProps[] = [
  {
    iconSrc: '/text.png',
    alt: 'Zoiko Group Code of Ethics',
    title: <span className="block whitespace-nowrap">Zoiko Group Code of Ethics</span>,
    description: (
      <>
        Comprehensive ethical guidelines covering all
        <br />
        business activities and relationships
      </>
    ),
    pdfUrl: '#',
  },
  {
    iconSrc: '/lock.png',
    alt: 'Anti-Bribery & Corruption Policy',
    title: (
      <>
        Anti-Bribery &amp; Corruption
        <br />
        Policy
      </>
    ),
    description: (
      <>
        Detailed policy outlining our zero-tolerance
        <br />
        approach to bribery and corruption
      </>
    ),
    pdfUrl: '#',
  },
  {
    iconSrc: '/bag.png',
    alt: 'Anti-Tax Evasion Statement',
    title: <span className="block whitespace-nowrap">Anti-Tax Evasion Statement</span>,
    description: (
      <>
        Our commitment to full tax compliance across all
        <br />
        operating jurisdictions
      </>
    ),
    pdfUrl: '#',
  },
];

export default function PoliciesAndCodes() {
  return (
    <section className="w-full bg-[#FFF8F0] py-16 px-4 md:px-8">
      <div className="max-w-[1360px] mx-auto flex flex-col items-center">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mb-12">
          <h2 className="text-[#333333] text-3xl font-semibold font-sans leading-10 mb-2">
            Policies &amp; Codes of Conduct
          </h2>
          <p className="text-[#666666] text-lg font-normal font-sans leading-7">
            Access our comprehensive governance documents and ethical guidelines
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-[1280px] justify-items-center">
          {policies.map((policy, index) => (
            <div
              key={index}
              className="w-full max-w-[400px] h-[384px] bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-t-4 border-[#E31E24] px-4 py-8 flex flex-col items-center text-center justify-between transition-transform duration-200 hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0 mt-2">
                <Image
                  src={policy.iconSrc}
                  alt={policy.alt}
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>

              {/* Title Container - Fixed height for exact 2-line alignment */}
              <div className="h-16 flex items-center justify-center w-full my-1">
                <h3 className="text-[#E31E24] text-xl xl:text-2xl font-bold font-sans leading-8 text-center">
                  {policy.title}
                </h3>
              </div>

              {/* Description Container - Fixed height for exact 2-line alignment */}
              <div className="h-12 flex items-center justify-center w-full my-1">
                <p className="text-[#333333] text-sm xl:text-base font-normal font-sans leading-6 text-center">
                  {policy.description}
                </p>
              </div>

              {/* Download PDF Button */}
              <a
                href={policy.pdfUrl || '#'}
                className="w-40 h-12 rounded-md border-2 border-[#E31E24] text-[#E31E24] text-base font-semibold font-sans flex items-center justify-center hover:bg-[#E31E24] hover:text-white transition-colors duration-200 mt-2 mb-2"
              >
                Download PDF
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}