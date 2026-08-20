import React from 'react';
import Image from 'next/image';

export default function ScholarshipProcess() {
  return (
    <section className="w-full bg-[#FFF8F0] py-16 px-6 lg:px-10 flex flex-col items-center">
      <div className="max-w-[1440px] w-full flex flex-col items-center">
        {/* Section Title */}
        <h2 className="text-[#333333] text-3xl font-semibold                                                            leading-10 mb-12 text-center">
          Scholarship Process
        </h2>

        {/* 3 Cards Grid */}
        <div className="w-full max-w-[1360px] grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Card 1: Eligibility */}
          <div className="bg-[#FFFFFF] rounded-2xl p-8 border border-[#EFEFEF] flex flex-col items-center text-center shadow-sm">
            <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
              <Image
                src="/hug.png"
                alt="Eligibility Icon"
                width={64}
                height={64}
                className="object-contain"
              />
            </div>
            <h3 className="text-[#E31E24] text-2xl font-bold                                                            leading-8 mb-4">
              Eligibility
            </h3>
            <p className="text-[#666666] text-base font-normal                                                            leading-6">
              Students from underrepresented or underserved backgrounds seeking educational opportunities.
            </p>
          </div>

          {/* Card 2: Types of Scholarships */}
          <div className="bg-[#FFFFFF] rounded-2xl p-8 border border-[#EFEFEF] flex flex-col items-center text-center shadow-sm">
            <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
              <Image
                src="/book.png"
                alt="Types of Scholarships Icon"
                width={64}
                height={64}
                className="object-contain"
              />
            </div>
            <h3 className="text-[#E31E24] text-2xl font-bold                                                            leading-8 mb-4">
              Types of Scholarships
            </h3>
            <div className="text-left w-full space-y-3">
              <p className="text-base font-normal                                                            leading-6">
                <span className="text-[#E31E24] font-bold">Need-based:</span>{' '}
                <span className="text-[#666666]">Financial hardship assistance</span>
              </p>
              <p className="text-base font-normal                                                            leading-6">
                <span className="text-[#E31E24] font-bold">Merit-based:</span>{' '}
                <span className="text-[#666666]">Academic or leadership potential</span>
              </p>
              <p className="text-base font-normal                                                            leading-6">
                <span className="text-[#E31E24] font-bold">Vocational-focused:</span>{' '}
                <span className="text-[#666666]">Hospitality/culinary students</span>
              </p>
            </div>
          </div>

          {/* Card 3: Selection Process */}
          <div className="bg-[#FFFFFF] rounded-2xl p-8 border border-[#EFEFEF] flex flex-col items-center text-center shadow-sm">
            <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
              <Image
                src="/tickk.png"
                alt="Selection Process Icon"
                width={64}
                height={64}
                className="object-contain"
              />
            </div>
            <h3 className="text-[#E31E24] text-2xl font-bold                                                            leading-8 mb-4">
              Selection Process
            </h3>
            <p className="text-[#666666] text-base font-normal                                                            leading-6">
              Transparent criteria with external advisors consulted as program scales to ensure fairness and diversity.
            </p>
          </div>
        </div>

        {/* Ready to Apply Banner */}
        <div className="w-full max-w-[1360px] bg-[#FFFFFF] rounded-2xl p-8 sm:p-12 shadow-[0px_4px_16px_0px_rgba(0,0,0,0.10)] flex flex-col items-center text-center">
          <h3 className="text-[#E31E24] text-2xl font-bold                                                            leading-8 mb-3">
            Ready to Apply?
          </h3>
          <p className="text-[#666666] text-base font-normal                                                            leading-6 max-w-[700px] mb-8">
            Applications are reviewed quarterly. Start your journey toward educational opportunity today.
          </p>
          <button className="bg-[#E31E24] hover:bg-[#d01920] transition-colors rounded-lg px-8 py-3 shadow-md flex items-center justify-center">
            <span className="text-white text-base font-semibold                                                           ">
              Apply Now
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}