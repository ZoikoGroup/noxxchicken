"use client";

import React from "react";

export default function QuickTake() {
  const points = [
    "We collect minimal data to process orders and improve service",
    "We use your data for delivery, rewards, and optional marketing",
    "We never sell your data",
    "You're in control — you can update, limit, or delete your information",
  ];

  return (
    <section className="w-full bg-[#FFFBF7] py-8 px-6 md:px-12 flex justify-center">
      <div className="w-full max-w-[1360px] min-h-[384px] bg-gradient-to-br from-[#F0F8FF] to-[#F5F9FF] rounded-xl shadow-[0px_4px_12px_0px_rgba(227,30,36,0.08)] border-l-[6px] border-[#E31E24] pt-[81px] pb-12 pl-[46px] pr-[46px] flex flex-col justify-start gap-6">
        
        {/* Section Title */}
        <h2 className="text-[#E31E24] text-3xl font-semibold                                               leading-10">
          Quick Take
        </h2>

        {/* List Content */}
        <div className="w-full max-w-[1274px] flex flex-col gap-4">
          {points.map((text, index) => (
            <div key={index} className="flex items-start gap-2 h-6">
              <span className="text-[#28A745] text-base font-bold                                               leading-6 select-none">
                ✓
              </span>
              <p className="text-[#333333] text-base font-medium                                               leading-6">
                {text}
              </p>
            </div>
          ))}

          {/* Specialized Interactive Email Row */}
          <div className="flex items-start gap-2 h-6">
            <span className="text-[#28A745] text-base font-bold                                               leading-6 select-none">
              ✓
            </span>
            <p className="text-[#333333] text-base font-medium                                               leading-6">
              Questions? Email{" "}
              <a 
                href="mailto:privacy@zoikofoods.com" 
                className="text-[#E31E24] font-semibold hover:underline"
              >
                privacy@zoikofoods.com
              </a>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}