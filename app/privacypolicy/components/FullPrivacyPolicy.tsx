"use client";

import React from "react";

export default function FullPrivacyPolicy() {
  const collectionData = [
    { label: "Guest info:", desc: " Name, contact, login credentials" },
    { label: "Orders & payments:", desc: " Transaction details (stored securely)" },
    { label: "Rewards program:", desc: " Points earned, redemptions" },
    { label: "Device/browser:", desc: " Cookies, IP address, analytics data" },
    { label: "Optional:", desc: " Dietary preferences, if shared voluntarily" },
  ];

  return (
    <section className="w-full bg-[#FFFBF7] py-8 px-6 md:px-12 flex justify-center">
      <div className="w-full max-w-[1360px] flex flex-col gap-8">
        
        {/* Main Header Anchor for Full Policy Section */}
        <h2 className="text-[#E31E24] text-3xl font-semibold                                 leading-10">
          Full Privacy Policy
        </h2>

        {/* Unified Card Panel Container */}
        <div className="w-full rounded-lg border border-neutral-200 overflow-hidden shadow-sm bg-white">
          
          {/* Card Title Sub-header Block */}
          <div className="w-full bg-[#FFFAE8] border-b border-neutral-200 py-[22px] px-7">
            <h3 className="text-zinc-800 text-2xl font-bold                                 leading-8">
              Data We Collect
            </h3>
          </div>

          {/* Collection Items Grid list */}
          <div className="w-full flex flex-col divide-y divide-zinc-100 py-4 px-7">
            {collectionData.map((item, index) => (
              <div 
                key={index} 
                className="py-4 text-base                                 leading-6 flex flex-col sm:flex-row sm:gap-1"
              >
                <span className="text-[#E31E24] font-bold">
                  {item.label}
                </span>
                <span className="text-zinc-800 font-normal">
                  {item.desc}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}