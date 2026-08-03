"use client";

import React from "react";

export default function CookiesTracking() {
  const cookieTypes = [
    "Essential cookies (required for ordering)",
    "Analytics cookies (performance tracking)",
    "Marketing cookies (only with opt-in)",
  ];

  return (
    <div className="w-full max-w-[1360px] bg-white rounded-lg border-2 border-[#E0E0E0] overflow-hidden shadow-sm">
      
      {/* Header Banner */}
      <div className="w-full bg-[#FFFAE8] border-b border-[#E0E0E0] py-[22px] px-7">
        <h3 className="text-[#333333] text-2xl font-bold                                 leading-8">
          Cookies &amp; Tracking
        </h3>
      </div>

      {/* Content Layout Body */}
      <div className="w-full bg-white border-t border-[#EFEFEF] p-7 flex flex-col gap-6">
        
        {/* Cookie Categories List */}
        <ul className="list-disc pl-5 flex flex-col gap-4 text-[#333333] text-base font-normal                                 leading-6">
          {cookieTypes.map((text, idx) => (
            <li key={idx} className="pl-1">
              {text}
            </li>
          ))}
        </ul>

        {/* Dynamic Action Button Link */}
        <button className="self-start text-[#FF8C00] text-base font-semibold                                 leading-6 border-b-2 border-[#FF8C00] hover:opacity-80 transition-opacity pb-0.5 mt-2">
          Manage My Cookie Settings
        </button>

      </div>
    </div>
  );
}