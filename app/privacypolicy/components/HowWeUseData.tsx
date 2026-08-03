"use client";

import React from "react";

export default function HowWeUseData() {
  const usagePoints = [
    "Fulfilling orders & deliveries",
    "Managing loyalty/rewards programs",
    "Marketing offers (only with consent)",
    "Fraud prevention and system security",
    "Analytics to improve menus, apps, and service",
  ];

  return (
    <div className="w-full max-w-[1360px] bg-white rounded-lg border-2 border-[#E0E0E0] overflow-hidden shadow-sm">
      
      {/* Yellow Top Banner Title Block */}
      <div className="w-full bg-[#FFFAE8] border-b border-[#E0E0E0] py-[22px] px-7">
        <h3 className="text-[#333333] text-2xl font-bold                                         leading-8">
          How We Use Data
        </h3>
      </div>

      {/* Bulleted Content Section */}
      <div className="w-full bg-white border-t border-[#EFEFEF] p-7">
        <ul className="list-disc pl-5 flex flex-col gap-4 text-[#333333] text-base font-normal                                         leading-6">
          {usagePoints.map((text, index) => (
            <li key={index} className="pl-1">
              {text}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}