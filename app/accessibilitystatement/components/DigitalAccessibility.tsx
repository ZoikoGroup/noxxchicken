"use client";

import React from "react";

const ACCESSIBILITY_FEATURES = [
  "Screen reader compatibility (JAWS, NVDA, VoiceOver)",
  "Keyboard navigation enabled throughout the site",
  "Alt-text applied to all images",
  "Contrast ratios reviewed for optimal readability"
];

export default function DigitalAccessibility() {
  return (
    <section className="w-full bg-white py-12 px-6 md:px-12 flex justify-center">
      <div className="w-full max-w-[1360px] min-h-[384px] bg-[#F9F9F9] rounded-xl border-l-4 border-[#FF8C00] pt-[73px] pb-12 pl-[36px] pr-8 flex flex-col justify-start gap-6 overflow-hidden">
        
        {/* Card Title */}
        <h2 className="text-[#E31E24] text-3xl font-semibold font-['Inter'] leading-10">
          Digital Accessibility (Website & App)
        </h2>

        {/* Feature Check-list Stack */}
        <ul className="flex flex-col gap-4 w-full">
          {ACCESSIBILITY_FEATURES.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3">
              {/* Bullet Indicator (Custom stylized dot matching design) */}
              <span className="text-[#333333] text-base font-normal font-['Inter'] leading-6 select-none">•</span>
              <span className="text-[#333333] text-base font-normal font-['Inter'] leading-6">
                {feature}
              </span>
            </li>
          ))}
        </ul>

        {/* Footer Support Statement */}
        <p className="text-[#333333] text-base font-normal font-['Inter'] leading-6 max-w-[840px] mt-2">
          We regularly review our website and app against WCAG standards to ensure the best possible experience for all users.
        </p>

      </div>
    </section>
  );
}