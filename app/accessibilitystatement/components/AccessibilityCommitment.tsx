"use client";

import React from "react";

export default function AccessibilityCommitment() {
  return (
    <section className="w-full bg-white py-12 px-6 md:px-12 flex justify-center">
      <div className="w-full max-w-[1360px] min-h-[256px] bg-gradient-to-r from-red-50 to-neutral-50 rounded-xl shadow-[0px_4px_12px_0px_rgba(227,30,36,0.08)] border-l-[6px] border-[#E31E24] pt-[81px] pb-12 pl-[46px] pr-8 flex flex-col justify-start gap-6 overflow-hidden">
        
        {/* Title */}
        <h2 className="text-[#E31E24] text-3xl font-semibold    leading-10 whitespace-nowrap">
          Our Commitment
        </h2>

        {/* Commitment Details Paragraph Stack */}
        <div className="flex flex-col gap-4 w-full">
          
          {/* First paragraph with fluid text scaling to prevent cutoff */}
          <p className="text-[#333333] text-[11px] sm:text-xs md:text-sm xl:text-base font-medium    leading-6 whitespace-nowrap">
            Noxx Chicken follows Zoiko Foods Corp.&apos;s accessibility framework. We are aligned with{" "}
            <span className="text-[#E31E24] font-bold">
              ADA (USA)
            </span>
            ,{" "}
            <span className="text-[#E31E24] font-bold">
              UK Equality Act
            </span>
            , and{" "}
            <span className="text-[#E31E24] font-bold">
              WCAG 2.1 AA guidelines
            </span>
            .
          </p>

          {/* Second paragraph with fluid text scaling to prevent cutoff */}
          <p className="text-[#333333] text-[11px] sm:text-xs md:text-sm xl:text-base font-medium    leading-6 whitespace-nowrap">
            Our commitment applies across our website, mobile app, loyalty program, and restaurants. Accessibility is a journey, and we are committed to continuous improvement.
          </p>
          
        </div>

      </div>
    </section>
  );
}