"use client";

import React from "react";

export default function AccessibilityCompliance() {
  return (
    <section className="w-full bg-[#FFFBF7] py-6 px-6 md:px-12 flex justify-center">
      <div className="w-full max-w-[1360px] min-h-[160px] bg-gradient-to-br from-[#F0F0F0] to-[#F5F5F5] rounded-lg border-l-[6px] border-t border-t-[#666666]/10 border-l-[#666666] pt-[35px] pb-9 pl-[38px] pr-[38px] flex flex-col justify-start gap-[12px]">
        
        {/* Section Title */}
        <h3 className="text-[#666666] text-2xl font-bold         leading-8">
          Accessibility &amp; Compliance
        </h3>

        {/* Statement text: Responsive & safe wrapping, breaking strictly before 'requirements.' on desktop */}
        <p className="text-[#666666] text-sm font-normal         leading-6 max-w-[1245.40px] break-words">
          We are working toward full WCAG 2.1 AA compliance and welcome feedback to guide improvements. This statement reflects our commitment to ADA Title III (USA) and UK Equality Act 2010
          <br className="hidden lg:inline" />
          requirements.
        </p>

      </div>
    </section>
  );
}