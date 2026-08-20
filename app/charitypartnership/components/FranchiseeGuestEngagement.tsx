import React from 'react';
import Image from 'next/image';

export default function FranchiseeGuestEngagement() {
  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-10 font-sans">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#333333] text-3xl sm:text-4xl font-semibold leading-tight tracking-tight">
            Franchisee &amp; Guest Engagement
          </h2>
        </div>

        {/* Cards Container - Exact gap matching Figma */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          
          {/* Card 1: Franchisees */}
          <div className="bg-[#F9F9F9] border border-[#F5F5F5] rounded-2xl p-8 flex flex-col justify-between items-center text-center shadow-sm">
            <div className="w-full flex flex-col items-center">
              {/* Header Icon */}
              <div className="w-16 h-16 relative flex items-center justify-center mb-4">
                <Image
                  src="/24.png"
                  alt="Franchisees Icon"
                  width={56}
                  height={56}
                  className="object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-[#E31E24] text-2xl font-bold leading-8 mb-3">
                Franchisees
              </h3>

              {/* Description */}
              <p className="text-[#666666] text-base font-normal leading-6 mb-6">
                Required to align with at least one charity initiative annually as part of brand<br className="hidden sm:inline" /> standards.
              </p>

              {/* Bullet List */}
              <div className="w-full text-left space-y-3 mb-8">
                <div className="text-sm leading-6">
                  <span className="text-[#E31E24] font-bold">Local Impact:</span>{' '}
                  <span className="text-[#666666] font-normal">Support charities in your community</span>
                </div>
                <div className="text-sm leading-6">
                  <span className="text-[#E31E24] font-bold">Brand Alignment:</span>{' '}
                  <span className="text-[#666666] font-normal">Maintain Noxx values and standards</span>
                </div>
                <div className="text-sm leading-6">
                  <span className="text-[#E31E24] font-bold">Resource Support:</span>{' '}
                  <span className="text-[#666666] font-normal">Access to partnership resources and guidance</span>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="w-full flex justify-start mt-auto">
              <button className="px-6 py-3 border-2 border-[#E31E24] text-[#E31E24] text-base font-semibold rounded-lg hover:bg-[#E31E24] hover:text-white transition-colors duration-200">
                Franchisee Guidelines
              </button>
            </div>
          </div>

          {/* Card 2: Guests */}
          <div className="bg-[#F9F9F9] border border-[#F5F5F5] rounded-2xl p-8 flex flex-col justify-between items-center text-center shadow-sm">
            <div className="w-full flex flex-col items-center">
              {/* Header Icon */}
              <div className="w-16 h-16 relative flex items-center justify-center mb-4">
                <Image
                  src="/heart.png"
                  alt="Guests Icon"
                  width={56}
                  height={56}
                  className="object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-[#E31E24] text-2xl font-bold leading-8 mb-3">
                Guests
              </h3>

              {/* Text List Block - All items left-aligned together */}
              <div className="w-full text-left mb-8">
                {/* Description Text */}
                <p className="text-[#666666] text-base font-normal leading-6 mb-6">
                  Multiple ways for customers to support and engage with our charity partnerships.
                </p>

                {/* List Items starting at the exact same left boundary */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 relative flex-shrink-0 flex items-center justify-center">
                      <Image
                        src="/bulb.png"
                        alt="Bulb Icon"
                        width={20}
                        height={20}
                        className="object-contain"
                      />
                    </div>
                    <div className="text-sm leading-6">
                      <span className="text-[#E31E24] font-bold">Recommend a Charity:</span>{' '}
                      <span className="text-[#666666] font-normal">Suggest local organizations for partnership</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 relative flex-shrink-0 flex items-center justify-center">
                      <Image
                        src="/$.png"
                        alt="Dollar Icon"
                        width={20}
                        height={20}
                        className="object-contain"
                      />
                    </div>
                    <div className="text-sm leading-6">
                      <span className="text-[#E31E24] font-bold">Round-up Donations:</span>{' '}
                      <span className="text-[#666666] font-normal">Digital orders support selected charities</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="w-full flex flex-wrap items-center justify-start gap-4 mt-auto">
              <button className="px-6 py-3 bg-[#E31E24] text-white text-base font-semibold rounded-lg hover:bg-[#c1151b] transition-colors duration-200">
                Suggest a Charity
              </button>
              <button className="px-6 py-3 border-2 border-[#E31E24] text-[#E31E24] text-base font-semibold rounded-lg hover:bg-[#E31E24] hover:text-white transition-colors duration-200">
                Learn About Round-up
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}