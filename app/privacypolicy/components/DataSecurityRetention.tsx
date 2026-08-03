"use client";

import React from "react";

export default function DataSecurityRetention() {
  const securityPoints = [
    "Payments encrypted & processed through PCI-DSS compliant providers",
    "Account/order history retained up to 7 years (for tax & legal obligations)",
    "Marketing consent data reviewed every 24 months",
    "Data deleted when no longer needed or requested by guest",
  ];

  return (
    <div className="w-full max-w-[1360px] bg-white rounded-lg border-2 border-[#E0E0E0] overflow-hidden shadow-sm">
      
      {/* Title Header Banner */}
      <div className="w-full bg-[#FFFAE8] border-b border-[#E0E0E0] py-[22px] px-7">
        <h3 className="text-[#333333] text-2xl font-bold                                   leading-8">
          Data Security &amp; Retention
        </h3>
      </div>

      {/* Main Content Layout Body */}
      <div className="w-full bg-white border-t border-[#EFEFEF] p-7">
        <ul className="list-disc pl-5 flex flex-col gap-4 text-[#333333] text-base font-normal                                   leading-6">
          {securityPoints.map((text, idx) => (
            <li key={idx} className="pl-1">
              {text}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}