import React from 'react';
import Image from 'next/image';

export default function TransparencyAndImpact() {
  return (
    <section className="w-full bg-[#FFF8F0] py-16 px-4 sm:px-6 lg:px-10 font-sans">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#333333] text-3xl font-semibold                           leading-10">
            Transparency &amp; Impact
          </h2>
        </div>

        {/* Content Container */}
        <div className="w-full max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Card 1: Annual Charity Impact Snapshot */}
          <div className="lg:col-span-8 bg-[#FFFFFF] rounded-2xl shadow-[0px_4px_16px_0px_rgba(0,0,0,0.10)] p-8 sm:p-10 flex flex-col justify-between">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 relative flex items-center justify-center mb-4">
                <Image
                  src="/graph.png"
                  alt="Graph Icon"
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <h3 className="text-[#E31E24] text-2xl font-bold                           leading-8 mb-2">
                Annual &quot;Charity Impact Snapshot&quot;
              </h3>
              <p className="text-[#78716c] text-base font-normal                           leading-6 max-w-[675px] mb-8">
                Published online with detailed insights into our partnerships, donations, and community impact.
              </p>
            </div>

            <div className="w-full space-y-4 pt-2">
              <div className="flex justify-between items-center pb-4 border-b border-[#FFF8F0]">
                <span className="text-[#78716c] text-base font-semibold                           leading-6">Meals donated:</span>
                <span className="text-[#E31E24] text-base font-bold                           leading-6">25,000+</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-[#FFF8F0]">
                <span className="text-[#78716c] text-base font-semibold                           leading-6">Events supported:</span>
                <span className="text-[#E31E24] text-base font-bold                           leading-6">45</span>
              </div>
              <div className="flex justify-between items-center pb-2">
                <span className="text-[#78716c] text-base font-semibold                           leading-6">Youth programs funded:</span>
                <span className="text-[#E31E24] text-base font-bold                           leading-6">8</span>
              </div>
            </div>
          </div>

          {/* Card 2: Future Integration */}
          <div className="lg:col-span-4 bg-[#FFFFFF] rounded-2xl shadow-[0px_4px_16px_0px_rgba(0,0,0,0.10)] p-8 sm:p-10 flex flex-col">
            <div className="flex flex-col items-center text-center">
              <h3 className="text-[#E31E24] text-2xl font-bold                           leading-8 mb-3">
                Future Integration
              </h3>
              <p className="text-[#78716c] text-sm font-normal                           leading-6 mb-6">
                Goal: integrate with Zoiko Group ESG reporting for comprehensive impact tracking and transparency.
              </p>
            </div>

            <div className="w-full space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-10 bg-[#E31E24] rounded-[20px] flex items-center justify-center shrink-0">
                  <span className="text-white text-sm font-semibold                           leading-6">2025</span>
                </div>
                <span className="text-[#78716c] text-sm font-normal                           leading-6">Enhanced reporting framework</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-16 h-10 bg-[#E31E24] rounded-[20px] flex items-center justify-center shrink-0">
                  <span className="text-white text-sm font-semibold                           leading-6">2026</span>
                </div>
                <span className="text-[#78716c] text-sm font-normal                           leading-6">Full ESG integration</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}