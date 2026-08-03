"use client";

import React from "react";

export default function YourRights() {
  const rightsData = [
    {
      region: "GDPR (UK/EU):",
      description: " Access, correction, deletion, portability",
    },
    {
      region: "CCPA (California):",
      description: " Right to know, delete, opt-out of sale",
    },
  ];

  return (
    <div className="w-full max-w-[1360px] bg-white rounded-lg border-2 border-[#E0E0E0] overflow-hidden shadow-sm">
      
      {/* Yellow Top Header Header Banner */}
      <div className="w-full bg-[#FFFAE8] border-b border-[#E0E0E0] py-[22px] px-7">
        <h3 className="text-[#333333] text-2xl font-bold                                                 leading-8">
          Your Rights
        </h3>
      </div>

      {/* Rights Content Row Breakdown */}
      <div className="w-full bg-white border-t border-[#EFEFEF] flex flex-col divide-y divide-[#EFEFEF] px-7 py-2">
        {rightsData.map((item, idx) => (
          <div key={idx} className="py-4 text-base                                                 leading-6">
            <span className="text-[#E31E24] font-bold">{item.region}</span>
            <span className="text-[#333333] font-normal">{item.description}</span>
          </div>
        ))}

        {/* Global Contact Request Row */}
        <div className="py-4 text-base                                                 leading-6">
          <span className="text-[#E31E24] font-bold">Global:</span>
          <span className="text-[#333333] font-normal">
            {" "}All guests can request access or deletion via{" "}
          </span>
          <a
            href="mailto:privacy@zoikofoods.com"
            className="text-[#E31E24] font-semibold hover:underline inline-block"
          >
            privacy@zoikofoods.com
          </a>
        </div>
      </div>

    </div>
  );
}