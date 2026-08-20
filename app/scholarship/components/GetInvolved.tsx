import React from 'react';
import Image from 'next/image';

export default function GetInvolved() {
  return (
    <section className="w-full bg-[#FFFFFF] py-16 px-6 lg:px-10 flex flex-col items-center">
      <div className="max-w-[1440px] w-full flex flex-col items-center">
        {/* Section Title */}
        <h2 className="text-[#333333] text-3xl font-semibold                                                 leading-10 mb-12 text-center">
          Get Involved
        </h2>

        {/* 3 Cards Grid */}
        <div className="w-full max-w-[1360px] grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Franchisees */}
          <div className="bg-[#FFF8F0] rounded-2xl p-8 border border-[#F9F9F9] flex flex-col items-center text-center shadow-sm justify-between">
            <div className="flex flex-col items-center">
              <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
                <Image
                  src="/24.png"
                  alt="Franchisees Icon"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <h3 className="text-[#E31E24] text-2xl font-bold                                                 leading-8 mb-4">
                Franchisees
              </h3>
              <p className="text-[#666666] text-base font-normal                                                 leading-6 mb-8">
                Encouraged to co-sponsor local scholarships with minimum expectations phased in gradually as the program grows.
              </p>
            </div>
            <button className="w-full max-w-[160px] py-3 rounded-lg border-2 border-[#E31E24] text-[#E31E24] hover:bg-[#E31E24] hover:text-white transition-colors text-base font-semibold                                                 flex items-center justify-center">
              Partner With Us
            </button>
          </div>

          {/* Card 2: NGOs & Education Partners */}
          <div className="bg-[#FFF8F0] rounded-2xl p-8 border border-[#F9F9F9] flex flex-col items-center text-center shadow-sm justify-between">
            <div className="flex flex-col items-center">
              <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
                <Image
                  src="/hand.png"
                  alt="NGOs and Education Partners Icon"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <h3 className="text-[#E31E24] text-2xl font-bold                                                 leading-8 mb-4">
                NGOs &amp; Education Partners
              </h3>
              <p className="text-[#666666] text-base font-normal                                                 leading-6 mb-8">
                Deliver training and provide oversight to ensure program quality and reach.
              </p>
            </div>
            <button className="w-full max-w-[180px] py-3 rounded-lg border-2 border-[#E31E24] text-[#E31E24] hover:bg-[#E31E24] hover:text-white transition-colors text-base font-semibold                                                 flex items-center justify-center">
              Become a Partner
            </button>
          </div>

          {/* Card 3: Donors & Guests */}
          <div className="bg-[#FFF8F0] rounded-2xl p-8 border border-[#F9F9F9] flex flex-col items-center text-center shadow-sm justify-between">
            <div className="flex flex-col items-center w-full">
              <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
                <Image
                  src="/heart.png"
                  alt="Donors and Guests Icon"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <h3 className="text-[#E31E24] text-2xl font-bold                                                 leading-8 mb-4">
                Donors &amp; Guests
              </h3>
              <div className="text-left w-full space-y-3 mb-8">
                <p className="text-base font-normal                                                 leading-6">
                  <span className="text-[#E31E24] font-bold">Round-up campaigns:</span>{' '}
                  <span className="text-[#666666]">at checkout</span>
                </p>
                <p className="text-base font-normal                                                 leading-6">
                  <span className="text-[#E31E24] font-bold">&quot;Sponsor a Seat&quot;:</span>{' '}
                  <span className="text-[#666666]">fund a student&apos;s training</span>
                </p>
              </div>
            </div>
            <button className="w-full max-w-[120px] py-3 rounded-lg border-2 border-[#E31E24] text-[#E31E24] hover:bg-[#E31E24] hover:text-white transition-colors text-base font-semibold                                                 flex items-center justify-center">
              Donate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}