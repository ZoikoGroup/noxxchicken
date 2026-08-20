// components/ReportingWhistleblowingSection.tsx
import React from "react";

export default function ReportingWhistleblowingSection() {
  return (
    <section className="w-full flex justify-center py-10 bg-white">
      <div className="w-[1360px] h-[475.17px] relative mx-auto">
        
        {/* Section Header */}
        <div className="w-96 h-10 left-[465px] top-[6px] absolute text-center justify-center text-red-600 text-3xl font-semibold leading-[51.20px] whitespace-nowrap">
          Reporting &amp; Whistleblowing
        </div>

        {/* Cards & Banner Container */}
        <div className="w-[800px] h-96 left-[280px] top-[83.19px] absolute">
          
          {/* Card 1: Dedicated Email */}
          <div className="w-96 h-60 left-0 top-0 absolute bg-red-50 rounded-xl outline outline-2 outline-offset-[-2px] outline-red-600">
            <div className="w-3.5 h-16 left-[185.19px] top-[32px] absolute text-center justify-center text-red-600 text-4xl font-normal leading-[64px]">
              📧
            </div>
            <div className="left-0 right-0 top-[116px] absolute text-center text-zinc-800 text-2xl font-bold leading-9 whitespace-nowrap">
              Dedicated Email
            </div>
            <div className="w-44 h-5 left-[104.13px] top-[170.80px] absolute">
              <a 
                href="mailto:ethics@zoikogroup.com" 
                className="w-44 h-5 left-0 top-0 absolute text-center justify-center text-red-600 text-base font-semibold leading-6 hover:underline whitespace-nowrap"
              >
                ethics@zoikogroup.com
              </a>
            </div>
            <div className="h-6 left-[250px] top-[14px] px-3 absolute bg-red-600 rounded-xl flex items-center justify-center">
              <span className="text-center text-white text-xs font-semibold uppercase leading-4 whitespace-nowrap">
                Confidential
              </span>
            </div>
          </div>

          {/* Card 2: Phase 2 */}
          <div className="w-96 h-60 left-[415px] top-0 absolute bg-white rounded-xl outline outline-2 outline-offset-[-2px] outline-amber-500">
            <div className="w-3.5 h-16 left-[185.19px] top-[32px] absolute text-center justify-center text-red-600 text-4xl font-normal leading-[64px]">
              🔄
            </div>
            <div className="w-24 h-9 left-[147.95px] top-[116px] absolute text-center justify-center text-zinc-800 text-2xl font-bold leading-9 whitespace-nowrap">
              Phase 2
            </div>
            <div className="w-80 h-6 left-[40.23px] top-[168.80px] absolute text-center justify-center text-zinc-800 text-base font-normal leading-6">
              Anonymous reporting tool to be introduced
            </div>
            <div className="h-6 left-[250px] top-[14px] px-3 absolute bg-amber-500 rounded-xl flex items-center justify-center">
              <span className="text-center text-white text-xs font-semibold uppercase leading-4 whitespace-nowrap">
                Coming Soon
              </span>
            </div>
          </div>

          {/* Bottom Commitment Banner */}
          <div className="w-[800px] h-28 left-0 top-[280.80px] absolute bg-red-600 rounded-xl">
            <div className="w-[677.21px] h-11 left-[61.69px] top-[32px] absolute text-left">
              <span className="text-white text-base font-bold leading-6">
                Our Commitment:
              </span>{" "}
              <span className="text-white text-base font-light leading-6">
                &quot;All reports are reviewed by Zoiko Foods compliance team under Zoiko<br />
                Group governance. Retaliation against whistleblowers is strictly prohibited.&quot;
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}