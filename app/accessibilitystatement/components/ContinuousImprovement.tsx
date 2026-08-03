"use client";

import React from "react";

export default function ContinuousImprovement() {
  return (
    <section className="w-full bg-white py-12 px-6 md:px-12 flex justify-center">
      <div className="w-full max-w-[1360px] min-h-[224px] bg-[#F0F8F0] rounded-xl border-l-[6px] border-[#28A745] pt-[73px] pb-12 pl-[36px] pr-[36px] flex flex-col justify-start gap-6">
        
        {/* Section Title */}
        <h2 className="text-[#E31E24] text-3xl font-semibold      leading-10">
          Continuous Improvement
        </h2>

        {/* 2-Line Text Content breaking exactly before Caribbean */}
        <p className="text-[#333333] text-base font-normal      leading-6 max-w-[1281.22px]">
          We conduct accessibility reviews periodically as we expand, integrating feedback into design updates and staff training. We&apos;re partnering with accessibility advisors in USA, UK, and
          <br />
          Caribbean markets to ensure we meet the highest standards.
        </p>

      </div>
    </section>
  );
}