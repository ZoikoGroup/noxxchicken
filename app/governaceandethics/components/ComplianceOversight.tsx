import React from 'react';

interface ComplianceColumn {
  title: string;
  description: string;
  isMainHighlight?: boolean;
}

const complianceData: ComplianceColumn[] = [
  {
    title: 'Mandatory Compliance Training',
    description: 'All franchisees and staff complete ethics training during onboarding and annual refreshers',
  },
  {
    title: 'Internal Reviews',
    description: 'Ongoing compliance monitoring and assessment as our network expands',
  },
  {
    title: 'External Audits',
    description: 'Independent third-party audits planned as network reaches scale milestones',
  },
  {
    title: 'Ensuring Standards Across Our Network',
    isMainHighlight: true,
    description: 'We maintain consistent ethical standards through comprehensive training, regular reviews, and ongoing oversight.',
  },
];

export default function ComplianceOversight() {
  return (
    <section id="compliance-oversight" className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif]">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        
        {/* Main Section Header */}
        <h2 className="text-[#333333] text-3xl font-semibold leading-10 text-center mb-10 sm:mb-12">
          Compliance &amp; Oversight
        </h2>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 w-full max-w-[1280px]">
          {complianceData.map((item, index) => (
            <div key={index} className="flex flex-col gap-2 text-left bg-white">
              
              {/* Title Header (Single line enforced via whitespace-nowrap) */}
              <h3
                className={`text-[#E31E24] text-base whitespace-nowrap ${
                  item.isMainHighlight ? 'font-bold leading-8' : 'font-semibold leading-6'
                }`}
              >
                {item.title}
              </h3>

              {/* Description Body */}
              <p
                className={`text-sm leading-6 ${
                  item.isMainHighlight ? 'text-[#333333] font-normal' : 'text-[#666666] font-normal'
                }`}
              >
                {item.description}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}