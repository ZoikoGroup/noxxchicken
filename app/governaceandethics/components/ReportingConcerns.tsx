import React from 'react';
import Image from 'next/image';

interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
}

const stepsData: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Submit Report',
    description: 'Send detailed information about the concern',
  },
  {
    stepNumber: 2,
    title: 'Initial Review',
    description: 'Compliance team assesses and acknowledges receipt',
  },
  {
    stepNumber: 3,
    title: 'Investigation',
    description: 'Thorough investigation with appropriate stakeholders',
  },
  {
    stepNumber: 4,
    title: 'Resolution',
    description: 'Corrective action taken and reporter updated',
  },
];

export default function ReportingConcerns() {
  return (
    <section id="reporting-concerns" className="w-full bg-[#FFF8F0] py-16 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif]">
      <div className="max-w-[1280px] mx-auto flex flex-col items-center">
        
        {/* Main Title */}
        <h2 className="text-[#333333] text-3xl font-semibold leading-10 text-center mb-12">
          Reporting Concerns
        </h2>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 w-full items-start mb-10">
          
          {/* Left Column: Speak Up & Channels */}
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-[#E31E24] text-2xl font-bold leading-8 mb-3">
                Speak Up With Confidence
              </h3>
              <p className="text-[#333333] text-lg font-normal leading-7">
                We encourage all stakeholders to report any concerns about ethical<br className="hidden sm:inline" />
                violations, safety issues, or misconduct. All reports are taken<br className="hidden sm:inline" />
                seriously and handled with appropriate confidentiality.
              </p>
            </div>

            {/* Reporting Cards Container */}
            <div className="flex flex-col gap-4 mt-2">
              
              {/* Email Reporting Card */}
              <div className="w-full bg-[#FFFFFF] rounded-lg p-5 shadow-[0px_2px_10px_0px_rgba(0,0,0,0.10)] flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-8 h-8 flex-shrink-0">
                    <Image
                      src="/e.png"
                      alt="Email Icon"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[#333333] text-base font-semibold leading-6">
                      Email Reporting
                    </span>
                    <a href="mailto:ethics@zoikogroup.com" className="text-[#E31E24] text-base font-semibold leading-6 hover:underline">
                      ethics@zoikogroup.com
                    </a>
                  </div>
                </div>
                {/* Left-aligned description */}
                <div className="text-[#666666] text-xs font-normal leading-5 text-left hidden sm:block">
                  Dedicated compliance team<br />review
                </div>
              </div>

              {/* Anonymous Reporting Card */}
              <div className="w-full bg-[#FFFFFF] rounded-lg p-5 shadow-[0px_2px_10px_0px_rgba(0,0,0,0.10)] flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-8 h-8 flex-shrink-0">
                    <Image
                      src="/lock.png"
                      alt="Lock Icon"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[#333333] text-base font-semibold leading-6">
                      Anonymous Reporting
                    </span>
                    <span className="text-[#E31E24] text-base font-semibold leading-6">
                      Coming in Phase 2
                    </span>
                  </div>
                </div>
                {/* Left-aligned description */}
                <div className="text-[#666666] text-xs font-normal leading-5 text-left hidden sm:block">
                  Secure, anonymous reporting<br />system
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Reporting Process */}
          <div className="flex flex-col gap-6">
            <h3 className="text-[#E31E24] text-2xl font-bold leading-8">
              Reporting Process
            </h3>

            {/* Stepper Steps */}
            <div className="flex flex-col gap-5">
              {stepsData.map((step) => (
                <div key={step.stepNumber} className="flex items-start gap-4">
                  {/* Step Badge */}
                  <div className="w-10 h-10 rounded-full bg-[#E31E24] text-[#FFFFFF] text-base font-bold flex items-center justify-center flex-shrink-0 leading-6">
                    {step.stepNumber}
                  </div>

                  {/* Step Details */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 pt-1">
                    <span className="text-[#333333] text-base font-semibold leading-6 min-w-[120px]">
                      {step.title}
                    </span>
                    <span className="text-[#666666] text-sm font-normal leading-6">
                      {step.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Banner: Confidential Review Callout */}
        <div className="w-full bg-[#E8F5E8] rounded-lg border-l-4 border-[#28A745] p-5">
          <p className="text-base leading-6">
            <span className="text-[#28A745] font-bold">Confidential Review:</span>{' '}
            <span className="text-[#333333] font-normal">
              All reports are reviewed confidentially by the Zoiko Group compliance team with appropriate protections for whistleblowers.
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}