"use client";

import React from "react";

export default function GovernanceFramework() {
  const governanceItems = [
    "Zoiko Group Code of Governance & Ethics",
    "OECD Corporate Governance Principles",
    "Applicable regional corporate governance standards (e.g., UK Companies Act, SEC guidelines)",
  ];

  return (
    <section className="w-full max-w-[1360px] mx-auto px-4 pt-[34px] pb-8">
      {/* Section Heading */}
      <h2 className="text-center text-[#E31E24] text-3xl md:text-4xl font-semibold mb-8">
        Governance Framework
      </h2>

      {/* Main Container Card */}
      <div className="bg-[#FFFAE8] rounded-xl p-6 md:p-10 flex flex-col gap-6">
        {/* Intro Subtitle */}
        <p className="text-[#333333] text-base leading-6">
          Noxx Chicken is governed as part of{" "}
          <span className="text-[#E31E24] font-semibold">Zoiko Foods Corp.</span>
          , under the umbrella of{" "}
          <span className="text-[#E31E24] font-semibold">Zoiko Group Inc.</span>
        </p>

        {/* Section Sub-heading */}
        <h3 className="text-[#E31E24] text-xl font-bold leading-8 mt-2">
          Governance guided by:
        </h3>

        {/* List of Governance Standards */}
        <div className="flex flex-col gap-4">
          {governanceItems.map((item, index) => (
            <div
              key={index}
              className="w-full bg-white rounded-lg border-l-4 border-[#FF8C00] px-6 py-5 shadow-sm min-h-[70px] flex items-center"
            >
              {/* Added pl-2 or pl-3 here for extra spacing from the left orange border */}
              <span className="text-[#333333] text-base font-medium leading-6 pl-3">
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Callout Banner */}
        <div className="w-full bg-[#E31E24] rounded-lg p-5 mt-2 text-center text-white text-base leading-6">
          Oversight delivered through{" "}
          <span className="font-semibold text-white underline decoration-white/40 underline-offset-4">
            Zoiko Group's Board
          </span>{" "}
          and delegated functions (audit, compliance, sustainability).
        </div>
      </div>
    </section>
  );
}