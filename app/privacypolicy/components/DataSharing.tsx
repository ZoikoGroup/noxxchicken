"use client";

import React from "react";

export default function DataSharing() {
  const partners = [
    "Delivery partners (UberEats, Just Eat, DoorDash)",
    "Payment processors (PCI-DSS certified)",
    "Marketing providers (if opted-in)",
    "When legally required (law enforcement/regulators)",
  ];

  return (
    <div className="w-full max-w-[1360px] bg-white rounded-lg border-2 border-[#E0E0E0] overflow-hidden shadow-sm">
      
      {/* Title Sub-header Top Banner */}
      <div className="w-full bg-[#FFFAE8] border-b border-[#E0E0E0] py-[22px] px-7">
        <h3 className="text-[#333333] text-2xl font-bold                                     leading-8">
          Data Sharing
        </h3>
      </div>

      {/* Main Content Layout Block */}
      <div className="w-full bg-white border-t border-[#EFEFEF] p-7 flex flex-col gap-6">
        
        <p className="text-[#333333] text-base font-normal                                     leading-6">
          We share data with:
        </p>

        {/* Dynamic Partner Lists */}
        <ul className="list-disc pl-5 flex flex-col gap-4 text-[#333333] text-base font-normal                                     leading-6">
          {partners.map((item, index) => (
            <li key={index} className="pl-1">
              {item}
            </li>
          ))}
        </ul>

        {/* Warning Callout Box */}
        <div className="bg-[#FFFAE8] rounded-sm p-3 border-l-4 border-[#B8860B] self-start max-w-full">
          <p className="text-yellow-600 text-base font-medium                                     leading-6">
            Note: We don&apos;t control partner platforms. Guests should review their policies separately.
          </p>
        </div>

      </div>
    </div>
  );
}